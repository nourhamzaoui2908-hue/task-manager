pipeline {
  agent any
  triggers { pollSCM('H/2 * * * *') }
  options { timestamps() }
  stages {
    stage('Backend') {
      steps { dir('backend') { sh 'mvn -B package -DskipTests' } }
    }
    stage('Frontend') {
      steps {
        dir('frontend') {
          sh 'npm ci'
          sh 'npx ng build'
        }
      }
    }
  }
  post {
    success { echo 'Build OK' }
    failure { echo 'Build FAILED' }
  }
}
