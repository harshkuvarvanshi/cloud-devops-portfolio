variable "project_name" {
  description = "Short project identifier for resource naming"
  type        = string
  default     = "devops-portfolio"
}

variable "aws_region" {
  description = "Primary AWS region for S3 bucket"
  type        = string
  default     = "us-east-1"
}

variable "bucket_name" {
  description = "Globally unique S3 bucket name for static site hosting"
  type        = string
}

variable "domain_name" {
  description = "Primary apex domain name (e.g., yourname.dev)"
  type        = string
}

variable "route53_zone_id" {
  description = "Hosted zone ID in Route 53 for DNS and ACM validation"
  type        = string
}
