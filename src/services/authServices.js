
import { api } from "./apiServices";

export async function login(data) {
    try {
        const res = await api.post("/auth/login", data)
        return res.data
    } catch (err) {
        return err.response.data
    }


}
export async function signup(data){
    try{
    const response =await api.post("/auth/register" , data);
    return response.data;
    }
    catch(err){
        return err.response.data
    }
}
export async function userProfile(){
    try{
    const response =await api.get("/profile");
    return response.data;
    }
    catch(err){
        return err.response.data
    }
}