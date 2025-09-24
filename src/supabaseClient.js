import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://tkjtjvgwxxssqgjszrhr.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRranRqdmd3eHhzc3FjanN6cmhyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg3MjU1MzcsImV4cCI6MjA3NDMwMTUzN30.V-vM-sdBEyu5Rh5liFJYZycpg-JDdq7gNFiQmUv7eg4";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
