# Yummi

Yummi is a food-ordering application with a React frontend, an Express API, MongoDB, and Redis.

## Run locally with Docker Compose

Requirements: Docker Desktop with Docker Compose.

1. Copy the environment templates:

   ```powershell
   Copy-Item env\backend.env.example env\backend.env
   Copy-Item env\mongodb.env.example env\mongodb.env
   Copy-Item env\redis.env.example env\redis.env
   ```

2. Replace the `replace_with_...` values with strong local secrets. Use the same
   Mongo app password in `env\backend.env` and `env\mongodb.env`, and the same
   Redis password in `env\backend.env` and `env\redis.env`. Use alphanumeric
   passwords so the MongoDB URL does not need URL-encoding.

3. Start the application:

   ```powershell
   docker compose up --build -d
   ```

4. Open <http://localhost:8081>. The API is available through the frontend's
   `/api` proxy.

The Compose setup keeps MongoDB and Redis internal to its Docker network. Data
persists in Docker volumes. `docker compose down -v` removes those volumes and
permanently deletes local database data.

## Run on Kubernetes with Minikube

Requirements: Minikube, `kubectl`, and enough local resources for the frontend,
backend, MongoDB, and Redis.

1. Start Minikube and build the images in its image store:

   ```powershell
   minikube start
   minikube image build -t yummi-backend:v1 .\backend
   minikube image build -t yummi-frontend:v1 .\frontend
   ```

2. Create the Kubernetes Secret. Replace each example value before running:

   ```powershell
   kubectl create secret generic yummi-secret `
     --from-literal=JWT_SECRET=replace-with-a-long-random-secret `
     --from-literal=MONGO_INITDB_ROOT_PASSWORD=replace-with-a-strong-root-password `
     --from-literal=MONGO_APP_PASSWORD=replace-with-a-strong-app-password `
     --from-literal=REDIS_PASSWORD=replace-with-a-strong-redis-password
   ```

   Use an alphanumeric Mongo app password, because it is embedded in the
   MongoDB connection URL.

3. Apply the manifests and wait for the pods:

   ```powershell
   kubectl apply -k .\k8s\
   kubectl get pods
   ```

4. Forward the frontend service and open it:

   ```powershell
   kubectl port-forward service/frontend 8080:8080
   ```

   Open <http://localhost:8080>. Keep the port-forward command running while
   using the application. The frontend proxies API requests to the backend
   service inside the cluster.

The MongoDB manifest uses a persistent volume claim. Removing the Kubernetes
resources does not necessarily remove that data; inspect the PVC before deleting
it.

## Project materials

- [Kubernetes deployment diagram](./yummi-k8s-diagram.svg)
- [צילומים מועד מהבינה.docx](./צילומים%20מועד%20מהבינה.docx)
- [צילומים תעוד.docx](./צילומים%20תעוד.docx)

## Registration behavior

User signup validates required fields, email format, and password strength.
New restaurant registrations are accepted automatically and are immediately
visible in the restaurant list.
