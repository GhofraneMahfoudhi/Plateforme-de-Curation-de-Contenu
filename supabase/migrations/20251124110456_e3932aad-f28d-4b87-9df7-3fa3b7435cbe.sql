-- Add n8n webhook URL to profiles
ALTER TABLE public.profiles
ADD COLUMN IF NOT EXISTS n8n_webhook_url TEXT;