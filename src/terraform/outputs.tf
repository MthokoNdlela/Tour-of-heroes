output "deployment_token" {
  value     = azurerm_static_web_app.app.api_key
  sensitive = true
}
output "default_host_name" {
  value = azurerm_static_web_app.app.default_host_name
}