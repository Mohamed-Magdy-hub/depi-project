pipeline {
  agent any
  environment {
    DOCKER_HOST = "tcp://localhost:2375"   // use DinD sidecar
    IMAGE_NAME = "makenmohamed/url-shortener"
    KUBE_NAMESPACE = "url-shortener"
  }
  stages {
    stage('Checkout') {
      steps { checkout scm }
    }
    stage('Build') {
      steps {
        sh 'docker version || true'
        sh 'docker build -t $IMAGE_NAME:latest app'
      }
    }
    stage('Login & Push') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'dockerhub-creds', usernameVariable: 'DOCKER_USER', passwordVariable: 'DOCKER_PASS')]) {
          sh 'echo "$DOCKER_PASS" | docker login -u "$DOCKER_USER" --password-stdin'
          sh 'docker push $IMAGE_NAME:latest'
        }
      }
    }
    stage('Deploy') {
      steps {
        sh '''
          kubectl create namespace $KUBE_NAMESPACE --dry-run=client -o yaml | kubectl apply -f -
          kubectl -n $KUBE_NAMESPACE apply -f k8s/app.yaml
        '''
      }
    }
  }
  post {
    always {
      sh 'docker logout || true'
    }
  }
}

