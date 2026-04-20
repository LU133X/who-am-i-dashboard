
-- Create soul_connections table
CREATE TABLE public.soul_connections (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  sender_id UUID NOT NULL,
  receiver_id UUID NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'rejected')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  CONSTRAINT unique_connection UNIQUE (sender_id, receiver_id),
  CONSTRAINT no_self_connect CHECK (sender_id <> receiver_id)
);

-- Enable RLS
ALTER TABLE public.soul_connections ENABLE ROW LEVEL SECURITY;

-- Users can view their own connections (sent or received)
CREATE POLICY "Users can view own connections"
ON public.soul_connections
FOR SELECT
USING (auth.uid() = sender_id OR auth.uid() = receiver_id);

-- Users can send connection requests
CREATE POLICY "Users can send connection requests"
ON public.soul_connections
FOR INSERT
WITH CHECK (auth.uid() = sender_id);

-- Only receiver can update status (accept/reject)
CREATE POLICY "Receiver can update connection status"
ON public.soul_connections
FOR UPDATE
USING (auth.uid() = receiver_id);

-- Either party can delete
CREATE POLICY "Either party can delete connection"
ON public.soul_connections
FOR DELETE
USING (auth.uid() = sender_id OR auth.uid() = receiver_id);

-- Trigger for updated_at
CREATE TRIGGER update_soul_connections_updated_at
BEFORE UPDATE ON public.soul_connections
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Index for fast lookups
CREATE INDEX idx_soul_connections_sender ON public.soul_connections(sender_id);
CREATE INDEX idx_soul_connections_receiver ON public.soul_connections(receiver_id);
CREATE INDEX idx_soul_connections_status ON public.soul_connections(status);
