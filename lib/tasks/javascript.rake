namespace :javascript do
  desc "Install locked dependencies and build the JavaScript bundle"
  task :build do
    sh "npm ci --include=dev"
    sh "npm run build"
  end
end

task "assets:precompile" => "javascript:build"
