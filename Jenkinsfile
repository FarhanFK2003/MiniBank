// MiniBank CI/CD pipeline (Declarative, Windows agent).
//
// Stages: Validate Parameters -> Checkout -> Environment Info -> Install
//         Dependencies -> Lint -> Build -> Deploy
//
// Each branch is deployed to its own folder:
//   D:\MiniBank-Deployments\<branch name with "/" replaced by "__">

pipeline {
    agent any

    parameters {
        string(
            name: 'BRANCH_NAME',
            defaultValue: 'main',
            trim: true,
            description: 'Git branch to build and deploy (e.g. main, feature/dashboard).'
        )
    }

    options {
        // The Checkout stage below checks out the branch chosen in BRANCH_NAME,
        // so the automatic checkout of the job's configured branch is skipped.
        skipDefaultCheckout(true)
        // Two builds must never write to the same deployment folder at once.
        disableConcurrentBuilds()
        timeout(time: 30, unit: 'MINUTES')
        buildDiscarder(logRotator(numToKeepStr: '20'))
    }

    environment {
        REPO_URL        = 'https://github.com/FarhanFK2003/MiniBank.git'
        GIT_CREDENTIALS = 'github-minibank'
        DEPLOY_ROOT     = 'D:\\MiniBank-Deployments'
        CI              = 'true'
    }

    stages {
        stage('Validate Parameters') {
            steps {
                script {
                    def branch = (params.BRANCH_NAME ?: '').trim()

                    if (!branch) {
                        error 'BRANCH_NAME must not be empty.'
                    }
                    if (branch.length() > 100) {
                        error "BRANCH_NAME is too long (${branch.length()} characters, maximum 100)."
                    }
                    // Windows folders are case-insensitive, so 'feature/Dashboard' and
                    // 'feature/dashboard' would share (and overwrite) one deployment folder.
                    if (branch.matches('.*[A-Z].*')) {
                        error "BRANCH_NAME '${branch}' must not contain uppercase letters " +
                              '(deployment folders on Windows are case-insensitive).'
                    }
                    // Allow-list: lowercase letters, digits, '.', '_', '-', '/'. Must start with a
                    // lowercase letter or digit (this also rules out leading '-', '.', '/').
                    // Excludes spaces, '\', ':', '%', '&', '^', quotes, etc., so the name is
                    // safe to use in a Windows path and in batch/PowerShell commands.
                    if (!branch.matches('[a-z0-9][a-z0-9._/-]*')) {
                        error "BRANCH_NAME '${branch}' contains invalid characters. " +
                              "Allowed: lowercase letters, digits, '.', '_', '-', '/'; " +
                              'it must start with a lowercase letter or digit.'
                    }
                    // Path traversal and malformed Git ref names.
                    if (branch.contains('..')) {
                        error "BRANCH_NAME '${branch}' must not contain '..'."
                    }
                    // '__' is reserved: '/' is mapped to '__' for the folder name, so
                    // allowing it would let 'a/b' and 'a__b' share (and overwrite) one folder.
                    if (branch.contains('__')) {
                        error "BRANCH_NAME '${branch}' must not contain '__' (reserved for the deployment folder mapping)."
                    }
                    if (branch.endsWith('/') || branch.contains('//')) {
                        error "BRANCH_NAME '${branch}' must not end with '/' or contain '//'."
                    }
                    for (segment in branch.split('/')) {
                        if (segment.startsWith('.') || segment.endsWith('.') || segment.endsWith('.lock')) {
                            error "BRANCH_NAME '${branch}' has an invalid path segment '${segment}'."
                        }
                    }

                    def folderName = branch.replace('/', '__')

                    // Windows reserved device names cannot be used as folder names.
                    def reserved = ['CON', 'PRN', 'AUX', 'NUL',
                                    'COM1', 'COM2', 'COM3', 'COM4', 'COM5', 'COM6', 'COM7', 'COM8', 'COM9',
                                    'LPT1', 'LPT2', 'LPT3', 'LPT4', 'LPT5', 'LPT6', 'LPT7', 'LPT8', 'LPT9']
                    if (reserved.contains(folderName.tokenize('.')[0].toUpperCase())) {
                        error "BRANCH_NAME '${branch}' maps to a reserved Windows folder name."
                    }

                    env.TARGET_BRANCH = branch
                    env.DEPLOY_FOLDER = folderName
                    env.DEPLOY_DIR    = "${env.DEPLOY_ROOT}\\${folderName}"

                    currentBuild.displayName = "#${env.BUILD_NUMBER} ${branch}"

                    echo "Selected branch       : ${env.TARGET_BRANCH}"
                    echo "Deployment folder     : ${env.DEPLOY_FOLDER}"
                    echo "Deployment destination: ${env.DEPLOY_DIR}"
                }
            }
        }

        stage('Checkout') {
            steps {
                echo "Checking out branch '${env.TARGET_BRANCH}' from ${env.REPO_URL}"
                checkout([
                    $class: 'GitSCM',
                    // Full ref so only a branch (not a tag or commit) can match.
                    branches: [[name: "refs/heads/${env.TARGET_BRANCH}"]],
                    userRemoteConfigs: [[
                        url: env.REPO_URL,
                        credentialsId: env.GIT_CREDENTIALS
                    ]],
                    // Start from a clean working tree (removes old node_modules and dist).
                    extensions: [[$class: 'CleanBeforeCheckout']]
                ])
            }
        }

        stage('Environment Info') {
            steps {
                bat '''
                    call node --version || exit /b 1
                    call npm --version || exit /b 1
                '''
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'call npm ci --no-audit --no-fund'
            }
        }

        stage('Lint') {
            steps {
                bat 'call npm run lint'
            }
        }

        stage('Build') {
            steps {
                bat '''
                    call npm run build || exit /b 1
                    if not exist "dist\\index.html" (
                        echo ERROR: Build output dist\\index.html was not found.
                        exit /b 1
                    )
                '''
            }
        }

        stage('Deploy') {
            steps {
                echo "Deploying branch '${env.TARGET_BRANCH}' to ${env.DEPLOY_DIR}"
                powershell '''
                    $ErrorActionPreference = 'Stop'
                    try {
                        $source = Join-Path $env:WORKSPACE 'dist'
                        $root   = [System.IO.Path]::GetFullPath($env:DEPLOY_ROOT).TrimEnd('\\')
                        $target = [System.IO.Path]::GetFullPath($env:DEPLOY_DIR).TrimEnd('\\')

                        if (-not (Test-Path -LiteralPath (Join-Path $source 'index.html') -PathType Leaf)) {
                            throw "Build output not found: $source\\index.html"
                        }

                        # Defence in depth: the target must be a direct child of the deployment root.
                        if ((Split-Path -Parent $target) -ne $root -or $target -eq $root) {
                            throw "Refusing to deploy: '$target' is not a direct child of '$root'."
                        }

                        if (-not (Test-Path -LiteralPath $root)) {
                            Write-Host "Creating deployment root: $root"
                            New-Item -ItemType Directory -Path $root -Force | Out-Null
                        }

                        # Never deploy through a redirected root: if the root were a junction or
                        # symlink, deleting a branch folder would delete files somewhere else.
                        # Checked before any branch deployment folder is touched.
                        $rootItem = Get-Item -LiteralPath $root -Force
                        if (-not $rootItem.PSIsContainer) {
                            throw "Refusing to deploy: deployment root '$root' is not a directory."
                        }
                        if ($rootItem.Attributes -band [System.IO.FileAttributes]::ReparsePoint) {
                            throw "Refusing to deploy: deployment root '$root' is a junction or symbolic link."
                        }

                        if (Test-Path -LiteralPath $target) {
                            $item = Get-Item -LiteralPath $target -Force
                            # Never recurse into a junction/symlink: it could delete files outside the root.
                            if ($item.Attributes -band [System.IO.FileAttributes]::ReparsePoint) {
                                throw "Refusing to deploy: '$target' is a junction or symbolic link."
                            }
                            Write-Host "Removing previous deployment: $target"
                            Remove-Item -LiteralPath $target -Recurse -Force
                        }

                        Write-Host "Creating deployment folder: $target"
                        New-Item -ItemType Directory -Path $target -Force | Out-Null

                        Write-Host "Copying $source -> $target"
                        Get-ChildItem -LiteralPath $source -Force |
                            Copy-Item -Destination $target -Recurse -Force

                        $count = (Get-ChildItem -LiteralPath $target -Recurse -File).Count
                        Write-Host "Deployment complete: $count file(s) in $target"
                    }
                    catch {
                        Write-Host "ERROR: Deployment failed: $($_.Exception.Message)"
                        exit 1
                    }
                '''
            }
        }
    }

    post {
        success {
            echo "SUCCESS: Branch '${env.TARGET_BRANCH}' was built and deployed to ${env.DEPLOY_DIR}"
        }
        failure {
            echo "FAILURE: Pipeline failed for branch '${env.TARGET_BRANCH ?: params.BRANCH_NAME}'. " +
                 'Check the stage logs above.'
        }
        aborted {
            echo "ABORTED: Pipeline was aborted for branch '${env.TARGET_BRANCH ?: params.BRANCH_NAME}'."
        }
    }
}
