import dotenv from 'dotenv';
import path from 'path'; 

dotenv.config({ path: path.join(process.cwd(), '.env') }); 

export default {
    ip_address: process.env.IP_ADDRESS,
    port: process.env.PORT,
};
