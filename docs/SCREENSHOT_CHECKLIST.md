# Screenshot Checklist

Capture these after each stage is actually completed.

- [ ] React app running locally
- [ ] `npm test` successful
- [ ] `npm run build` successful
- [ ] Docker image build successful
- [ ] Trivy scan successful
- [ ] Docker Hub repository/tag visible
- [ ] SonarQube Quality Gate = PASSED
- [ ] Jenkins pipeline all stages green
- [ ] Terraform apply completed
- [ ] `kubectl get nodes`
- [ ] `kubectl get pods -o wide`
- [ ] `kubectl rollout status deployment/react-cicd`
- [ ] `kubectl get svc react-cicd`
- [ ] Browser showing the application through the AWS LoadBalancer

Note: images in `docs/images` are illustrative examples only. Replace them with real screenshots from your own run.
