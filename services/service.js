import axiosInstance from "../helper/axizosInstance/AxiosInstance";

const service = {
    registerUser:async(payload) =>{
        try{
            let data = await axiosInstance.post("/users", payload)
            // console.log(data)
            return data
        }
        catch (error){
            console.error("Error during registration:", error);
            return error
        }
    },
    
    loginUser:async (payload) =>{
        try{
            // console.log("payload data from service: ", payload)
            let {data} = await axiosInstance.get(`/users?email=${payload.email}`, payload)
            // console.log("data :", data[0])
            // console.log("length :",data.length);
        
            let confirm = data.length>0 && payload.email===data[0].email && payload.password === data[0].password ? {isCredintials:true, data} : {isCredintials:false}
            // console.log(confirm);
            return confirm
        }
        catch (error){
            console.log(error);
        }
    },
    checkUserExit:async (email)=>{
        try{
            let user = await axiosInstance.get(`users?email=${email}`)
            // console.log(user.data.length)
            return user.data.length > 0
        }
        catch (error){
            console.log(error);
            return error
        }


    },
    addTodo:async (payload)=>{
        try{
            let data = await axiosInstance.post('/todo', payload)
            // console.log(data)
            return data
        }
        catch (error){
            // console.log("error",error);
            return error
        }
    },
    getTodo:async (email)=>{
        try{
            let data = await axiosInstance.get(`/todo?createdBy=${email}`)
            // console.log(data)
            return data
        }
        catch (error){
            // console.log("error",error);
            return error
        }
    },
    updateTodo:async (todoId, payload)=>{
        try{
            // console.log(todoId.id);
            let data = await axiosInstance.put(`/todo/${todoId.id}`, payload);
            // console.log(data.data[0]);
            return data
        }
        catch (error){
            console.log("Error: ",error)

        }
    },
     deleteTodo:async (todoId)=>{
        try{
            console.log(todoId);
            let data = await axiosInstance.delete(`/todo/${todoId}`);
            // console.log(data)
            return data
        }
        catch (error){
            console.log("Error: ",error)

        }
    }
}

export default service