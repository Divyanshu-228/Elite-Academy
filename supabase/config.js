import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const supabaseUrl = "https://jtjdzdplzdzwuindamri.supabase.co";
const supabaseKey = "sb_publishable_iciIVqeLZUddH8uhfvNpkQ_NoJLuUNS";

export const supabase = createClient(
    supabaseUrl,
    supabaseKey);
