# LIS Online – SMB Share and Image Integration Documentation

## 1. Purpose

This guide explains how LIS developers should integrate the existing SMB file share into the backend and make files, particularly images, accessible from the frontend. Kubernetes has already mounted the share in TST. Developers can read, organize, write and serve files using normal filesystem APIs.

## 2. Existing infrastructure

| Property | Configuration |
|---|---|
| Application | LIS Online |
| Environment | TST |
| Kubernetes cluster | AM4 (`am4-cnap-otg`) |
| Namespace | `wm-lis-o` |
| Backend Deployment | `lis-online-backend` |
| Backend Service | `lis-online-backendservice` |
| Windows SMB path | `\\ad.rws.nl\a-dfs01\appsdata\Lis\Data` |
| Linux mount path | `/mnt/lis-share` |
| CSI driver | `smb.csi.k8s.io` |
| PV | `lis-smb-pv-tst` |
| PVC | `lis-smb-pvc` |
| Access mode | ReadWriteMany |
| Authentication | Managed by Kubernetes |
| Mount status | Successfully mounted |

Directory access has been verified from the running backend. Application-level write access still needs to be tested. The service account credentials are already stored in a Kubernetes Secret; developers do not need them.

The working PV uses `dir_mode=0775` and `file_mode=0664`. Do not reintroduce `vers=3.0`: forcing this version previously caused mount error 95. Automatic SMB negotiation resolved the error.

## 3. Architecture

```mermaid
flowchart TD
    A[LIS frontend / browser] -->|HTTPS GET| B[Backend Ingress]
    B --> C[Backend Service]
    C --> D[LIS Backend API]
    D -->|Standard filesystem operations| E[Mounted SMB share /mnt/lis-share]
    E -->|File bytes| D
    D -->|HTTP image response| C
```

The browser communicates with the backend API, not the SMB server. The backend is responsible for authorization, filename validation and returning file content. An Ingress routes HTTP requests but cannot directly expose a container's filesystem.

## 4. Understanding the mounted share

The following paths refer to the same underlying storage:

| Windows path relative to Data | Backend filesystem path |
|---|---|
| `Pictures\otg.png` | `/mnt/lis-share/Pictures/otg.png` |
| `Pictures\photo.jpg` | `/mnt/lis-share/Pictures/photo.jpg` |
| `Documents\report.pdf` | `/mnt/lis-share/Documents/report.pdf` |
| `Exports\data.csv` | `/mnt/lis-share/Exports/data.csv` |

The application does not need an SMB client library, a network drive mapping, SMB connection code, or SMB credentials. Kubernetes handles those responsibilities. Use the Linux path, not the Windows UNC path, inside the container.

The examples below assume ASP.NET Core/C# and React with Vite. Adapt them to the existing project structure and authentication system. They have not been compiled or tested against the actual LIS source code.

## 5. Backend configuration

Use an optional environment variable, `LIS_SHARE_PATH`, to keep the storage location configurable across environments.

### Complete Kubernetes Service and Deployment YAML

```yaml
apiVersion: v1
kind: Service
metadata:
  name: lis-online-backendservice
  namespace: ${KUBE_NAMESPACE}
  labels:
    app: lis-online-backend
spec:
  ports:
    - name: http
      port: 80
      targetPort: 80
  selector:
    app: lis-online-backend
  type: ClusterIP
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: lis-online-backend
  namespace: ${KUBE_NAMESPACE}
spec:
  replicas: 1
  selector:
    matchLabels:
      app: lis-online-backend
  template:
    metadata:
      labels:
        app: lis-online-backend
    spec:
      containers:
        - name: lis-online-backend
          image: ${BACKEND_IMAGE}
          ports:
            - name: http
              containerPort: 80
          env:
            - name: HTTPS_PROXY
              value: "http://webproxy.rws.nl:8080"
            - name: HTTP_PROXY
              value: "http://webproxy.rws.nl:8080"
            - name: LIS_SHARE_PATH
              value: "/mnt/lis-share"
          securityContext:
            allowPrivilegeEscalation: false
            runAsUser: 0
          volumeMounts:
            - name: lis-smb-storage
              mountPath: /mnt/lis-share
      volumes:
        - name: lis-smb-storage
          persistentVolumeClaim:
            claimName: lis-smb-pvc
      imagePullSecrets:
        - name: harbor-registry-secret
```

The mount already exists in TST. The only proposed addition is the optional environment variable. The existing security context is preserved, not a recommendation to run new workloads as root.

Read the setting in C#:

```csharp
string sharePath = Environment.GetEnvironmentVariable("LIS_SHARE_PATH")
    ?? "/mnt/lis-share";
```

## 6. Reading files

Use the standard `System.IO` library.

### List files

```csharp
string[] files = Directory.GetFiles("/mnt/lis-share");
foreach (string file in files)
{
    Console.WriteLine(Path.GetFileName(file));
}
```

### List pictures

```csharp
string picturesPath = Path.Combine("/mnt/lis-share", "Pictures");
foreach (string picture in Directory.EnumerateFiles(picturesPath))
{
    Console.WriteLine(Path.GetFileName(picture));
}
```

### Read an image or text file

```csharp
byte[] imageBytes = await File.ReadAllBytesAsync(
    "/mnt/lis-share/Pictures/otg.png");
```

```csharp
string content = await File.ReadAllTextAsync("/mnt/lis-share/example.txt");
```

For large files, prefer streaming instead of reading the entire file into memory.

### Check existence

```csharp
bool exists = File.Exists("/mnt/lis-share/Pictures/otg.png");
```

Existence checks are not guarantees: another process may move or delete the file before it is opened. Handle filesystem exceptions as well.

## 7. Organizing files

The following operations are independent examples. They modify the actual SMB share, not just the container. Use test files and authorized directories when experimenting.

### Create a directory

```csharp
Directory.CreateDirectory("/mnt/lis-share/Pictures/Processed");
```

### Copy a file

```csharp
string source = "/mnt/lis-share/Pictures/otg.png";
string destination = "/mnt/lis-share/Pictures/Processed/otg.png";
Directory.CreateDirectory(Path.GetDirectoryName(destination)!);
File.Copy(source, destination, overwrite: false);
```

Copying preserves the original. `overwrite: false` protects an existing destination from accidental replacement.

### Move a file

```csharp
string source = "/mnt/lis-share/Pictures/otg.png";
string destination = "/mnt/lis-share/Pictures/Processed/otg.png";
Directory.CreateDirectory(Path.GetDirectoryName(destination)!);
File.Move(source, destination);
```

Moving removes the original path after success. Use coordination when multiple workers process the same files.

### Rename a file

```csharp
File.Move("/mnt/lis-share/Pictures/otg.png",
          "/mnt/lis-share/Pictures/otg-new.png");
```

### Write a new file without overwriting

```csharp
await using var stream = new FileStream(
    "/mnt/lis-share/example.txt", FileMode.CreateNew, FileAccess.Write);
await using var writer = new StreamWriter(stream);
await writer.WriteAsync("Generated by LIS Online");
```

### Delete a file

```csharp
File.Delete("/mnt/lis-share/example.txt");
```

Only perform authorized deletions. Changes persist across pod replacement because the storage is remote.

## 8. Making images accessible through HTTP

The browser cannot use `/mnt/lis-share/Pictures/otg.png` directly: it is a Linux filesystem path inside the backend container, not a URL.

Expose a backend endpoint such as `GET /api/pictures/otg.png`. The intended TST URL is:

```
https://ont-lis-backend-online.k8s.otg.cnap-am4.intranet.rws.nl/api/pictures/otg.png
```

1. The browser sends an HTTP GET request.
2. The existing Ingress forwards the request to the backend Service.
3. The backend validates authorization and filename.
4. The backend opens `/mnt/lis-share/Pictures/otg.png`.
5. The backend returns the binary image with `Content-Type: image/png`.
6. The browser displays it.

No copy into the frontend, database or Docker image is necessary. The URL becomes available only after the endpoint is deployed and routing and authentication are verified.

## 9. Backend image API implementation

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/pictures` | List available images |
| GET | `/api/pictures/{filename}` | Retrieve an individual image |

### PicturesController.cs

```csharp
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Configuration;

namespace LisOnline.Backend.Controllers;

[ApiController]
[Authorize]
[Route("api/pictures")]
public class PicturesController : ControllerBase
{
    private readonly string _picturesPath;

    private static readonly Dictionary<string, string> SupportedImageTypes =
        new(StringComparer.OrdinalIgnoreCase)
        {
            { ".png", "image/png" },
            { ".jpg", "image/jpeg" },
            { ".jpeg", "image/jpeg" },
            { ".webp", "image/webp" },
            { ".gif", "image/gif" }
        };

    public PicturesController(IConfiguration configuration)
    {
        string sharePath = configuration["LIS_SHARE_PATH"] ?? "/mnt/lis-share";
        _picturesPath = Path.Combine(sharePath, "Pictures");
    }

    [HttpGet]
    public IActionResult GetPictures()
    {
        try
        {
            if (!Directory.Exists(_picturesPath))
                return StatusCode(503, new { message = "Pictures directory unavailable." });

            var pictures = Directory.EnumerateFiles(_picturesPath)
                .Where(path => SupportedImageTypes.ContainsKey(Path.GetExtension(path)))
                .Where(path => (System.IO.File.GetAttributes(path) & FileAttributes.ReparsePoint) == 0)
                .Select(path => new
                {
                    filename = Path.GetFileName(path),
                    url = Url.Action(nameof(GetPicture), new { filename = Path.GetFileName(path) })
                }).ToList();

            return Ok(pictures);
        }
        catch (UnauthorizedAccessException)
        {
            return StatusCode(503, new { message = "File storage unavailable." });
        }
        catch (IOException)
        {
            return StatusCode(503, new { message = "File storage unavailable." });
        }
    }

    [HttpGet("{filename}")]
    public IActionResult GetPicture(string filename)
    {
        if (string.IsNullOrWhiteSpace(filename) || filename.Contains('/') ||
            filename.Contains('\\') || filename.Any(char.IsControl) ||
            filename == "." || filename == ".." || Path.GetFileName(filename) != filename)
        {
            return BadRequest(new { message = "Invalid filename." });
        }

        if (!SupportedImageTypes.TryGetValue(Path.GetExtension(filename), out string? contentType))
            return BadRequest(new { message = "Unsupported image format." });

        string filePath = Path.Combine(_picturesPath, filename);

        try
        {
            if ((System.IO.File.GetAttributes(filePath) & FileAttributes.ReparsePoint) != 0)
                return NotFound();

            var stream = new FileStream(filePath, FileMode.Open, FileAccess.Read,
                FileShare.Read, bufferSize: 65536, useAsync: true);

            Response.Headers["X-Content-Type-Options"] = "nosniff";
            Response.Headers["Cache-Control"] = "private, no-store";
            return File(stream, contentType, enableRangeProcessing: true);
        }
        catch (FileNotFoundException)
        {
            return NotFound(new { message = "Image not found." });
        }
        catch (DirectoryNotFoundException)
        {
            return NotFound(new { message = "Image not found." });
        }
        catch (UnauthorizedAccessException)
        {
            return StatusCode(503, new { message = "File storage unavailable." });
        }
        catch (IOException)
        {
            return StatusCode(503, new { message = "File storage unavailable." });
        }
    }
}
```

### Explanation

- `_picturesPath` restricts the API to the Pictures directory instead of exposing the entire share.
- `SupportedImageTypes` allows common image extensions and maps each to its MIME type. It does not validate actual image contents; validate uploads separately.
- `GetPictures()` returns filenames and relative API URLs for gallery construction.
- `GetPicture()` rejects path separators and invalid names, then opens the requested file.
- `[Authorize]` requires the existing authentication system. Add project-level authorization where different users may access different images.
- `FileStream` streams the response without allocating a complete image-sized byte array; MVC disposes the stream after the response.
- `Cache-Control: private, no-store` is a conservative default for sensitive images.
- Error responses avoid exposing internal filesystem paths.

This example assumes the Pictures directory and its parent directories are controlled by trusted applications or administrators. The reparse-point check is not a complete defense against symlink races or hostile filesystem modifications. Use stronger isolation if untrusted users can alter the directory structure.

### Register the controller

Integrate the following into the existing Program.cs, if not already present:

```csharp
builder.Services.AddControllers();
```

In the existing middleware pipeline:

```csharp
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();
```

Do not replace existing authentication setup. These snippets are integration points, not a replacement Program.cs.

## 10. Frontend integration

### Display a specific image

```jsx
export default function Picture() {
  return (
    <img
      src="https://ont-lis-backend-online.k8s.otg.cnap-am4.intranet.rws.nl/api/pictures/otg.png"
      alt="OTG"
      style={{ maxWidth: "100%", height: "auto" }}
    />
  );
}
```

This works if the browser can access the endpoint using the existing authentication mechanism, such as an applicable session cookie. An ordinary image element cannot add a custom Bearer Authorization header.

### Configure the backend base URL

For Vite, use the existing environment configuration or add the following to the TST build configuration:

```dotenv
VITE_API_BASE_URL=https://ont-lis-backend-online.k8s.otg.cnap-am4.intranet.rws.nl
```

```jsx
export default function Picture() {
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
  const filename = "otg.png";
  return <img src={`${apiBaseUrl}/api/pictures/${encodeURIComponent(filename)}`} alt="OTG" />;
}
```

Vite variables are normally embedded at build time. Reuse existing runtime configuration if the project supports it.

### Bearer token authentication: AuthenticatedPicture.jsx

When the API requires a JWT Bearer token, use the existing authenticated API client or fetch the image as a Blob. The following component shows the complete fetch approach.

```jsx
import { useEffect, useState } from "react";

export default function AuthenticatedPicture({ filename, accessToken }) {
  const [imageUrl, setImageUrl] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

  useEffect(() => {
    const controller = new AbortController();
    let objectUrl = null;

    async function loadPicture() {
      setLoading(true);
      setError(null);
      setImageUrl(null);

      try {
        const response = await fetch(
          `${apiBaseUrl}/api/pictures/${encodeURIComponent(filename)}`,
          {
            headers: { Authorization: `Bearer ${accessToken}` },
            signal: controller.signal
          }
        );
        if (!response.ok) throw new Error(`Image request failed: ${response.status}`);
        const blob = await response.blob();
        if (controller.signal.aborted) return;
        objectUrl = URL.createObjectURL(blob);
        setImageUrl(objectUrl);
      } catch (err) {
        if (!controller.signal.aborted) setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadPicture();
    return () => {
      controller.abort();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [apiBaseUrl, filename, accessToken]);

  if (loading) return <p>Loading image...</p>;
  if (error) return <p>Unable to load image: {error}</p>;
  return <img src={imageUrl} alt={filename} style={{ maxWidth: "100%", height: "auto" }} />;
}
```

Use the component with a token obtained from the existing authentication system:

```jsx
<AuthenticatedPicture filename="otg.png" accessToken={accessToken} />
```

The component sends the authorization header, receives the binary image, creates an object URL, and revokes it during cleanup. Avoid hardcoding or logging tokens. If Content Security Policy is enabled, the appropriate `img-src` rules must permit the backend origin or `blob:` URLs as applicable.

### Gallery listing

The list endpoint can return:

```json
[
  { "filename": "otg.png", "url": "/api/pictures/otg.png" },
  { "filename": "location-001.jpg", "url": "/api/pictures/location-001.jpg" },
  { "filename": "location-002.jpg", "url": "/api/pictures/location-002.jpg" }
]
```

These example filenames are illustrative. Use the returned list to render a gallery, applying the same authentication approach to each image. Refresh the list to discover newly added images. No rebuild is necessary merely to add files to the share.

## 11. Ingress configuration

Normally no Ingress change is needed if the backend already routes all HTTP paths to the Service. For example, the following is a path rule fragment:

```yaml
paths:
  - path: /
    pathType: Prefix
    backend:
      service:
        name: lis-online-backendservice
        port:
          number: 80
```

Verify the actual configuration:

```bash
kubectl get ingress lis-online-backend -n wm-lis-o -o yaml
```

Confirm that `/api/pictures/` reaches the backend without an incompatible rewrite or authentication restriction. The actual Ingress manifest has not been reviewed, so no unconditional guarantee is made about its routing.

## 12. CORS configuration

TST frontend origin: `https://ont-lis-online.k8s.otg.cnap-am4.intranet.rws.nl`

TST backend origin: `https://ont-lis-backend-online.k8s.otg.cnap-am4.intranet.rws.nl`

The two origins differ. Normal image elements can generally display cross-origin images without CORS, but JavaScript fetch, Bearer-token requests and canvas pixel access may require CORS. Existing API CORS rules may already be sufficient.

Example policy to integrate if needed:

```csharp
builder.Services.AddCors(options =>
{
    options.AddPolicy("LisFrontend", policy =>
    {
        policy.WithOrigins("https://ont-lis-online.k8s.otg.cnap-am4.intranet.rws.nl")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});
```

Middleware order:

```csharp
app.UseRouting();
app.UseCors("LisFrontend");
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();
```

Cross-origin cookie requests may also require `AllowCredentials()`, fetch credentials configuration and appropriate cookie settings. Use explicit trusted origins and reuse the existing application's policies rather than adding duplicate middleware. CORS is not a replacement for authorization.

## 13. TST, ACC and PRD

| Setting | TST | ACC | PRD |
|---|---|---|---|
| Cluster | AM4 | AM4 | Separate cluster |
| PVC name | `lis-smb-pvc` | `lis-smb-pvc` | `lis-smb-pvc` |
| Mount path | `/mnt/lis-share` | `/mnt/lis-share` | `/mnt/lis-share` |
| API path | `/api/pictures` | `/api/pictures` | `/api/pictures` |
| Application code | Same | Same | Same |

Only TST is confirmed configured. ACC needs its own namespaced PVC and Secret and a unique cluster-scoped PV and volume handle. PRD needs its own storage setup and SMB CSI driver on its cluster. Do not deploy a mandatory mount into an environment until its PVC is ready.

TST and ACC are intended to access the same share. Changes in one environment will be visible to the other. Consider separate output directories and explicit coordination for shared input files.

Suggested layout, not an existing directory inventory:

```
Data/
├── Pictures/      # Shared images
├── TST/           # Test-generated files
└── ACC/           # Acceptance-generated files
```

## 14. Security, reliability and performance

- Never accept arbitrary absolute filesystem paths from the browser. Resolve authorized filenames or image IDs inside a predefined directory.
- Apply application-level permissions. SMB account access does not imply that every LIS user may view every file.
- Validate actual image formats and file sizes for uploads. Do not rely exclusively on extensions.
- Handle missing files, `IOException`, `UnauthorizedAccessException` and temporary network interruptions. Log operational errors internally without leaking credentials or sensitive paths to clients.
- Use streaming and binary HTTP responses rather than Base64 in JSON. Consider thumbnails, lazy loading, pagination and private caching for large galleries.
- Coordinate concurrent file access and processing to avoid duplicate processing or accidental overwrites.
- For important generated files, write to a temporary file, close it and rename it into place within the same directory after successful completion.
- Local container storage is ephemeral; keep persistent files on the share.
- Do not expose the entire SMB share as an unauthenticated static website.

## 15. Testing and validation

### Verify the image exists

```bash
kubectl exec -n wm-lis-o deploy/lis-online-backend -- \
  ls -lah /mnt/lis-share/Pictures/otg.png
```

### Verify write access with a temporary file

```bash
kubectl exec -n wm-lis-o deploy/lis-online-backend -- sh -c '
  set -eu
  f=$(mktemp /mnt/lis-share/lis-write-test.XXXXXX)
  trap '\''rm -f "$f"'\'' EXIT
  printf "%s\n" "LIS Kubernetes write test" > "$f"
  cat "$f"
'
```

This uses a unique test filename, reads the contents and cleans up. It assumes the container includes `sh` and `mktemp`.

### Verify the backend API

After deploying the controller, open the following URL from a browser with appropriate network access and authentication:

<https://ont-lis-backend-online.k8s.otg.cnap-am4.intranet.rws.nl/api/pictures/otg.png>

For Bearer authentication, use the authenticated frontend or an API client instead of an unauthenticated browser tab.

Expected response:

```http
HTTP/1.1 200 OK
Content-Type: image/png
```

| HTTP status | Meaning |
|---|---|
| 200 | Image retrieved successfully |
| 400 | Invalid filename or unsupported format |
| 401 | Not authenticated |
| 403 | Not authorized |
| 404 | Image not found |
| 503 | Storage unavailable |

Test that the frontend renders the image, handles missing files gracefully, denies unauthorized requests and discovers newly added images without redeployment.

## 16. Developer implementation checklist

- [ ] Configure optional `LIS_SHARE_PATH`.
- [ ] Implement filesystem read and organization logic.
- [ ] Implement `GET /api/pictures/{filename}`.
- [ ] Implement `GET /api/pictures` if a gallery is needed.
- [ ] Implement filename validation and appropriate authorization.
- [ ] Integrate image display into React using the existing authentication approach.
- [ ] Verify CORS, cookie/token behavior and Ingress routing.
- [ ] Deploy backend and frontend through CI/CD in TST.
- [ ] Verify read/write permissions and end-to-end image display.
- [ ] Prepare ACC and PRD storage before deploying there.

## 17. Responsibility overview

| Task | Responsible team | Status |
|---|---|---|
| Install SMB CSI on AM4 | Infrastructure | Completed |
| Configure SMB credentials | Infrastructure | Completed |
| Create TST PV/PVC | Infrastructure | Completed |
| Mount SMB in backend | Infrastructure | Completed |
| Verify directory access | Infrastructure | Completed |
| Verify write access | Infrastructure / Developers | Pending verification |
| Implement file-management logic | Backend developers | Pending |
| Implement image API and authorization | Backend developers | Pending |
| Render images | Frontend developers | Pending |
| End-to-end testing | Development team | Pending |
| ACC and PRD storage | Infrastructure | Pending |

## 18. Expected final result

A photograph stored at `\\ad.rws.nl\a-dfs01\appsdata\Lis\Data\Pictures\otg.png` is accessible inside the backend at `/mnt/lis-share/Pictures/otg.png`. The backend serves it through `GET /api/pictures/otg.png`, and the frontend displays the HTTP response.

No SMB-specific application code or additional credential configuration is needed. The remaining work is to implement secure filesystem operations and HTTP endpoints, integrate the frontend and validate the complete workflow. The examples are proposed implementations, not changes already applied to the LIS source code.
