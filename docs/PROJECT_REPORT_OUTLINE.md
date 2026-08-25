# Project Report Outline

## 1. Title
End-to-End CI/CD Pipeline for React Application using Jenkins, Docker, SonarQube, Trivy, Terraform & Amazon EKS

## 2. Objective
Design and implement an automated CI/CD pipeline that builds, tests, scans, containerizes, and deploys a React application to Amazon EKS.

## 3. Architecture
Developer -> GitHub -> Jenkins
Jenkins stages:
Checkout -> Clean -> npm ci -> Test -> Build -> SonarQube -> Quality Gate -> Docker Build -> Trivy -> Docker Hub -> AWS CLI -> EKS -> Kubernetes -> Rollout -> Health Check

## 4. Infrastructure
Terraform provisions:
- VPC
- Internet Gateway
- NAT Gateway
- Public and private subnets
- Route tables
- Security groups
- IAM resources used by EKS
- EKS cluster
- Managed node group

## 5. Kubernetes
- Deployment
- Service
- Optional Ingress

## 6. Evidence
Insert actual screenshots from your environment for:
- GitHub
- Jenkins
- SonarQube
- Trivy
- Docker Hub
- Terraform
- EKS
- kubectl
- deployed application

## 7. Expected Outcome
- Automated CI/CD pipeline
- Secure code and image scanning
- Docker image published to Docker Hub
- Infrastructure provisioned using Terraform
- Application deployed successfully to Amazon EKS
- Automated rollout verification
