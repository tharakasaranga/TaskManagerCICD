pipeline {
    agent any

    environment {
        DOCKER_COMPOSE_FILE = "docker-compose.yml"
    }

    stages {

        stage('Checkout') {
            steps {
                git branch: 'main', url: 'https://github.com/tharakasaranga/TaskManagerCICD.git'
            }
        }

        stage('Build Docker Images') {
            steps {
                bat 'docker-compose -f %DOCKER_COMPOSE_FILE% build'
            }
        }

        stage('Stop Old Containers') {
            steps {
                bat 'docker-compose -f %DOCKER_COMPOSE_FILE% down'
            }
        }

        stage('Start Containers') {
            steps {
                bat 'docker-compose -f %DOCKER_COMPOSE_FILE% up -d'
            }
        }

        stage('Success') {
            steps {
                echo 'Deployment Successful 🚀'
            }
        }
    }
}
