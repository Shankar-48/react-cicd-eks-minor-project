pipeline {
  agent any

  environment {
    IMAGE_NAME = "react-cicd-demo"
    IMAGE_TAG = "${BUILD_NUMBER}"
    DOCKERHUB_USERNAME = credentials('dockerhub-creds')
    AWS_REGION = "ap-south-1"
    EKS_CLUSTER_NAME = "react-cicd-eks"
  }

  stages {
    stage('Checkout Source Code') {
      steps { checkout scm }
    }

    stage('Clean Workspace') {
      steps { sh 'rm -rf app/dist' }
    }

    stage('Install Dependencies') {
      steps { sh 'cd app && npm ci' }
    }

    stage('Unit Testing') {
      steps { sh 'cd app && npm test' }
    }

    stage('Build React Application') {
      steps { sh 'cd app && npm run build' }
    }

    stage('SonarQube Code Scan') {
      steps {
        withSonarQubeEnv('SonarQube') {
          sh 'sonar-scanner'
        }
      }
    }

    stage('Quality Gate') {
      steps {
        timeout(time: 10, unit: 'MINUTES') {
          waitForQualityGate abortPipeline: true
        }
      }
    }

    stage('Docker Build') {
      steps {
        sh 'docker build -t ${DOCKERHUB_USERNAME}/${IMAGE_NAME}:${IMAGE_TAG} -f docker/Dockerfile .'
      }
    }

    stage('Trivy Image Scan') {
      steps {
        sh 'trivy image --exit-code 1 --severity HIGH,CRITICAL ${DOCKERHUB_USERNAME}/${IMAGE_NAME}:${IMAGE_TAG}'
      }
    }

    stage('Docker Push') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'dockerhub-creds', usernameVariable: 'DH_USER', passwordVariable: 'DH_PASS')]) {
          sh 'echo "$DH_PASS" | docker login -u "$DH_USER" --password-stdin'
          sh 'docker push ${DOCKERHUB_USERNAME}/${IMAGE_NAME}:${IMAGE_TAG}'
        }
      }
    }

    stage('Configure AWS CLI') {
      steps {
        withCredentials([[$class: 'AmazonWebServicesCredentialsBinding', credentialsId: 'aws-creds']]) {
          sh 'aws sts get-caller-identity'
          sh 'aws eks update-kubeconfig --region ${AWS_REGION} --name ${EKS_CLUSTER_NAME}'
        }
      }
    }

    stage('Connect to Amazon EKS') {
      steps { sh 'kubectl get nodes' }
    }

    stage('Deploy using Kubernetes Manifests') {
      steps {
        sh 'sed -i "s#YOUR_DOCKERHUB_USERNAME/react-cicd-demo:1.0.0#${DOCKERHUB_USERNAME}/react-cicd-demo:${IMAGE_TAG}#" k8s/deployment.yaml'
        sh 'kubectl apply -f k8s/'
      }
    }

    stage('Verify Rollout') {
      steps {
        sh 'kubectl rollout status deployment/react-cicd --timeout=180s'
      }
    }

    stage('Health Check') {
      steps {
        sh 'kubectl get pods -o wide'
        sh 'kubectl get svc react-cicd'
      }
    }
  }

  post {
    always {
      sh 'docker logout || true'
    }
  }
}
