# Be sure to restart your server when you modify this file.

# Version of your assets, change this if you want to expire all your assets.
# Rails.application.config.assets.version = "1.0"

# Add additional assets to the asset load path.
# Rails.application.config.assets.paths << Emoji.images_path

# Use current sources instead of the checked-in production manifest.
if Rails.env.development? || Rails.env.test?
  Rails.application.config.assets.resolve_with = [:environment]
end
