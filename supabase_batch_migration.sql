-- NCCI Warehouse Inventory: batch tracking + warehouse-prefixed bin migration
-- Run in Supabase Dashboard > SQL Editor BEFORE deploying the revised website.
-- Existing records keep NULL batch_number; no batch values are invented.
-- Existing legacy bins are converted to the new warehouse-prefixed format where recognized.

ALTER TABLE public.inventory
ADD COLUMN IF NOT EXISTS batch_number text;

ALTER TABLE public.inventory_transactions
ADD COLUMN IF NOT EXISTS batch_number text;

-- Convert legacy standard bins, e.g. A1-001 -> WMAIN-A-1-001.
UPDATE public.inventory
SET bin_location =
    warehouse_location || '-' ||
    substring(bin_location from 1 for 1) || '-' ||
    substring(bin_location from 2 for 1) || '-' ||
    substring(bin_location from 4 for 3)
WHERE bin_location ~ '^[A-I][1-5]-[0-9]{3}$'
  AND COALESCE(warehouse_location, '') <> '';

-- Convert legacy overflow bins, e.g. A1-OVERFLOW -> WMAIN-A-1-OVERFLOW.
UPDATE public.inventory
SET bin_location =
    warehouse_location || '-' ||
    substring(bin_location from 1 for 1) || '-' ||
    substring(bin_location from 2 for 1) || '-OVERFLOW'
WHERE bin_location ~ '^[A-I][1-5]-OVERFLOW$'
  AND COALESCE(warehouse_location, '') <> '';

-- Convert the legacy receiving bin.
UPDATE public.inventory
SET bin_location = warehouse_location || '-RECEIVING'
WHERE bin_location = 'RECEIVING'
  AND COALESCE(warehouse_location, '') <> '';

-- Keep transaction history bin references aligned with inventory bin format.
UPDATE public.inventory_transactions
SET bin_location =
    warehouse_location || '-' ||
    substring(bin_location from 1 for 1) || '-' ||
    substring(bin_location from 2 for 1) || '-' ||
    substring(bin_location from 4 for 3)
WHERE bin_location ~ '^[A-I][1-5]-[0-9]{3}$'
  AND COALESCE(warehouse_location, '') <> '';

UPDATE public.inventory_transactions
SET bin_location =
    warehouse_location || '-' ||
    substring(bin_location from 1 for 1) || '-' ||
    substring(bin_location from 2 for 1) || '-OVERFLOW'
WHERE bin_location ~ '^[A-I][1-5]-OVERFLOW$'
  AND COALESCE(warehouse_location, '') <> '';

UPDATE public.inventory_transactions
SET bin_location = warehouse_location || '-RECEIVING'
WHERE bin_location = 'RECEIVING'
  AND COALESCE(warehouse_location, '') <> '';

CREATE INDEX IF NOT EXISTS idx_inventory_location_item_batch
ON public.inventory (warehouse_location, item_id, batch_number);
