# Minor Project: End-to-End CI/CD Pipeline for React Application

This implementation follows the uploaded project brief:
Developer -> GitHub -> Jenkins -> React build/test -> SonarQube -> Quality Gate -> Docker -> Trivy -> Docker Hub -> AWS CLI -> EKS -> Kubernetes -> rollout/health check.

## Important
- The AWS/EKS portion creates billable AWS resources. Destroy the infrastructure when you finish.
- Docker, Jenkins, SonarQube, Trivy, AWS CLI, kubectl and Terraform must be installed/configured.
- The first local setup uses `npm install` once to generate `package-lock.json`; after that, Jenkins uses the required `npm ci`.

## Folder structure
- `app/` - React application
- `docker/` - Docker configuration
- `k8s/` - Kubernetes Deployment and Service
- `terraform/` - VPC + EKS + managed node group
- `Jenkinsfile` - CI/CD pipeline
- `sonar-project.properties` - SonarQube project configuration
- `docs/` - project notes and screenshot checklist

## Fast local setup
```bash
cd app
npm install
npm run test
npm run build
npm run dev
```

Open the URL printed by Vite, normally http://localhost:5173.

Commit the generated `app/package-lock.json` before pushing to GitHub:
```bash
git add .
git commit -m "Initial React CI/CD project"
git push
```

## Docker
From the repository root:
```bash
docker build -t YOUR_DOCKERHUB_USERNAME/react-cicd-demo:1.0.0 -f docker/Dockerfile .
docker run --rm -p 8080:80 YOUR_DOCKERHUB_USERNAME/react-cicd-demo:1.0.0
```
Open http://localhost:8080.

## Terraform
Edit `terraform/terraform.tfvars` first.
Then:
```bash
cd terraform
terraform init
terraform fmt
terraform validate
terraform plan
terraform apply
```

After the cluster becomes active:
```bash
aws eks update-kubeconfig --region YOUR_REGION --name react-cicd-eks
kubectl get nodes
```

## Kubernetes
Edit the image in `k8s/deployment.yaml` to your Docker Hub image:
```yaml
image: YOUR_DOCKERHUB_USERNAME/react-cicd-demo:1.0.0
```

Then:
```bash
kubectl apply -f k8s/
kubectl rollout status deployment/react-cicd
kubectl get pods -o wide
kubectl get svc react-cicd
```

For a quick local verification of the LoadBalancer service:
```bash
kubectl get svc react-cicd
```
Wait until AWS assigns an external address.

## Jenkins
Create Jenkins credentials with these IDs:
- `dockerhub-creds` - Docker Hub username/password or access token
- `aws-creds` - AWS access key/secret key
- `sonarqube-token` - SonarQube token (if your Jenkins/Sonar setup requires it)

Configure a SonarQube server in Jenkins with the installation name:
`SonarQube`

Configure the SonarQube webhook to:
`https://YOUR_JENKINS_HOST/sonarqube-webhook/`

Create a Pipeline job connected to this GitHub repository and use the included `Jenkinsfile`.

Set these Jenkins environment variables as needed:
- `DOCKERHUB_USERNAME`
- `AWS_REGION`
- `EKS_CLUSTER_NAME`

## Screenshots to collect for the final report
1. GitHub repository
2. Jenkins successful pipeline with all stages green
3. SonarQube analysis / Quality Gate passed
4. Trivy scan result
5. Docker Hub image/tag
6. Terraform apply output
7. `kubectl get nodes`
8. `kubectl get pods`
9. `kubectl rollout status`
10. Browser showing the deployed React application

The repository also contains illustrative result images in `docs/images/`. They are examples, not claims of a real AWS deployment.
