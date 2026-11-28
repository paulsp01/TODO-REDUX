import React, { useState,useEffect } from "react";
import Card from "../components/Card";
import Taskform from "../components/Taskform";
import TaskList from "../components/TaskList";
import FilterBar from "../components/FilterBar";


import {
  NotepadText,
  ClockArrowDown,
  CircleCheckBig,
  LogOut,
} from "lucide-react";
import { useSelector,useDispatch } from 'react-redux'
import { useNavigate } from "react-router-dom";
import { logoutUser, setLoading as setAuthLoading } from "../redux/authSlice.js";
import { setTodos, setLoading, setError } from "../redux/todoSlice.js";
import { getAllTodos } from "../api/todoApi.js";
import { logout } from "../api/authApi.js";
const Home = () => {


 const dispatch = useDispatch()
 const navigate = useNavigate()
 const {todos,filter,loading,error} = useSelector(state => state.todo);
 const { loading: authLoading, user } = useSelector(state => state.auth);

 useEffect(()=>{
  const fetchTodos=async ()=>{
    try {
      dispatch(setLoading(true))
      const res=await getAllTodos()
      dispatch(setTodos(res.data.todos))
    } catch (error) {
       dispatch(
          setError(error.response?.data?.message || error.message)
        );
    }finally {

        dispatch(setLoading(false));

      }
  }
  fetchTodos()
 }, [dispatch])

 const handleLogout = async () => {
  dispatch(setAuthLoading(true))

  try {
   await logout()
   dispatch(logoutUser())
   dispatch(setTodos([]))
   navigate("/login")
  } catch (error) {
   dispatch(setError(error.response?.data?.message || error.message))
  } finally {
   dispatch(setAuthLoading(false))
  }
 }






const filteredTask= filter === "completed"? todos.filter(todo => todo.completed):filter === "pending"? todos.filter(todo => !todo.completed): todos;

const completedTasks=todos.filter(todo => todo.completed).length;
const pendingTasks=todos.filter(todo => !todo.completed).length;

  return (
    <div className="min-h-screen -mb-6 bg-slate-950 px-4 py-4 flex justify-center ">
      <div className="w-full max-w-4xl flex flex-col items-center  gap-6">

       <div className="relative w-full">
        <h1 className="text-3xl md:text-4xl font-bold text-white text-center">
          TODO <span className="text-purple-600">APP</span>
        </h1>
        <button
          type="button"
          onClick={() => navigate("/admin")}
          className={`${user?.role === "admin" ? "absolute" : "hidden"} left-0 top-1/2 flex -translate-y-1/2 items-center gap-2 rounded-lg border border-purple-400/40 bg-purple-500/10 px-3 py-2 text-sm font-semibold text-purple-300 transition hover:border-purple-400 hover:bg-purple-500/20`}
        >
          Admin
        </button>
        <button
          type="button"
          onClick={handleLogout}
          disabled={authLoading}
          className="absolute right-0 top-1/2 flex -translate-y-1/2 items-center gap-2 rounded-lg border border-red-400/40 bg-red-500/10 px-3 py-2 text-sm font-semibold text-red-300 transition hover:border-red-400 hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <LogOut size={18} />
          {authLoading ? "..." : ""}
        </button>
       </div>

     <div className="w-full grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-4">
          <Card
            title="Total Task"
            count={todos.length}
            para="All Your Task"
            icon={<NotepadText size={20} strokeWidth={3} />}
            color="purple"
          />
       <Card
            title="Completed"
            count={completedTasks}
            para="Task Done"
            icon={<CircleCheckBig size={20} strokeWidth={3} />}
            color="emerald"
          />
          <Card
            title="Pending"
            count={pendingTasks}
            para="Task To Do"
            icon={<ClockArrowDown size={20} strokeWidth={3} />}
            color="amber"
          />
        </div>

      
        <div className="w-full">
          <Taskform  />
        </div>

      
        <div className="w-full -mb-5">
          <FilterBar  totalTasks={todos} completedTasks={completedTasks} pendingTasks={pendingTasks}/>
        </div>

  <div className="w-full h-64 overflow-y-auto scrollbar scrollbar-thumb-violet-600 scrollbar-track-slate-900">
          <TaskList filteredTask={filteredTask}/>
        </div>

      </div>
    </div>
  );
};

export default Home;