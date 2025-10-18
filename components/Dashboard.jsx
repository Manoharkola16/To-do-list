import React, { useContext, useEffect, useState } from "react";
import { GlobalContext } from "../context/Context";
import service from "../services/service";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import {useNavigate } from "react-router-dom";

const Dashboard = () => {
  const { userdata } = useContext(GlobalContext);
  const [allTodo, setAllTodo] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      let data = await service.getTodo(userdata.loggedEmail);
      setAllTodo(data.data);
      return data.data;
    })();
  }, [allTodo]);

  const {mode} = useContext(GlobalContext);

  const confirmDelete = (onConfirm) => {
  toast.custom((t) => (
      <div className="bg-white p-4 rounded-lg shadow-lg">
        <p>Are you sure you want to delete?</p>
        <div className="flex justify-center gap-3 mt-3">
          <button
            onClick={() => {
              toast.dismiss(t.id);
              onConfirm();        
            }}
            className="bg-red-500 text-white px-3 py-1 rounded"
          >
            OK
          </button>
            <button
              onClick={() => toast.dismiss(t.id)} 
              className="bg-gray-300 px-3 py-1 rounded"
            >
              Cancel
            </button>
          </div>
        </div>
      ));
    };

    const handleDelete = (taskId) => {
      confirmDelete(() => {
        service.deleteTodo(taskId);
        console.log("Task deleted:", taskId);
        navigate("/dashboard");
        toast.success("Task deleted successfully!");
      });
    };


  return (
    <div className={`min-h-screen ${mode?'bg-gradient-to-br from-amber-50 to-orange-100':'bg-black'} flex flex-col items-center p-10 overflow-x-hidden pt-20`}>
      <motion.h1
        className="text-4xl font-extrabold text-orange-600 mb-10 drop-shadow-md tracking-wide"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        ✨ My Todo Dashboard ✨
      </motion.h1>

      <div className="flex flex-wrap justify-center gap-8 w-full">
        {allTodo.length > 0 ? (
          allTodo.map((ele, index) => (
            <motion.div
              key={index}
              className="bg-white shadow-lg hover:shadow-2xl transition-shadow duration-300 rounded-2xl w-[350px] h-[520px] flex flex-col justify-between p-6 border border-orange-200 hover:scale-105 transform transition-transform duration-300"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div>
                <h2 className="text-center text-2xl font-bold text-orange-500 mb-4 border-b-2 border-orange-300 pb-2">
                  Task #{index + 1}
                </h2>

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="font-semibold text-teal-500">Title:</span>
                    <span className="text-gray-700 font-medium">{ele.title}</span>
                  </div>

                  <div className="flex flex-col">
                    <span className="font-semibold text-violet-500">Description:</span>
                    <div className="h-[50px] overflow-y-scroll bg-amber-50 rounded-md">
                    <span className="text-gray-700 font-medium text-right w-[180px]">
                         {ele.description}
                    </span>
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <span className="font-semibold text-pink-500">Assignee:</span>
                    <span className="text-gray-700 font-medium">{ele.assignee}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="font-semibold text-red-500">Priority:</span>
                    <span className="text-gray-700 font-medium capitalize">{ele.priority}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="font-semibold text-indigo-500">Category:</span>
                    <span className="text-gray-700 font-medium">{ele.category}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="font-semibold text-cyan-500">Due Date:</span>
                    <span className="text-gray-700 font-medium">{ele.dueDate}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="font-semibold text-yellow-500">Est. Time (hrs):</span>
                    <span className="text-gray-700 font-medium">{ele.estimatedTime}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="font-semibold text-emerald-500">Tags:</span>
                    <span className="text-gray-700 font-medium">{ele.tags}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="font-semibold text-sky-500">Created By:</span>
                    <span className="text-gray-700 font-medium text-sm">{ele.createdBy}</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-between">
                <button
                  onClick={() =>{ 
                    navigate("/update", {state:ele});
                  }}
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-green-400 to-emerald-500 text-white font-semibold shadow-md hover:shadow-lg hover:scale-105 transition-transform duration-300"
                >
                  Update
                </button>
                <button
                  onClick={() => {
                    navigate("/dashboard", {state:ele});
                    handleDelete(ele.id)
                  }}
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-rose-400 to-red-500 text-white font-semibold shadow-md hover:shadow-lg hover:scale-105 transition-transform duration-300"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          ))
        ) : (
          <motion.h2
            className="text-red-500 font-bold text-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Please add your todos first 📝
          </motion.h2>
        )}
      </div>
    </div>
  );
};

export default Dashboard;