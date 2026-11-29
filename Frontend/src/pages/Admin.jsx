
import React, { useEffect, useMemo, useState } from "react";

import { useDispatch, useSelector } from "react-redux";
import {Users,Search,LogOut,ShieldCheck,Trash2,Mail, User} from "lucide-react";

import AdminTaskTable from "../components/admin/AdminTaskTable";

import { useNavigate } from "react-router-dom";
import { getAllUsers, deleteUser, updateUserRole, logout } from "../api/authApi.js";
import {setUsers,removeUser, logoutUser, setError, setLoading } from "../redux/authSlice.js";


const Admin = () => {
    const dispatch = useDispatch();
  const navigate = useNavigate();
const { users, user: currentUser } = useSelector(
  (state) => state.auth
);
  const [search, setSearch] = useState("");

  

useEffect(() => {
  const fetchUsers = async () => {
    try {
      dispatch(setLoading(true))
      const res = await getAllUsers();

      dispatch(setUsers(res.data.users));

    } catch (error) {
      dispatch(setError(
        error.response?.data?.message || error.message
      ));
    }finally{
      dispatch(setLoading(false))
    }
  };

  fetchUsers();
}, [dispatch]);


const handleDeleteUser = async (userId) => {
  try {
    const res = await deleteUser(userId);

    dispatch(removeUser(userId));

    console.log(res.data.message);

  } catch (error) {
    console.log(
      error.response?.data?.message || error.message
    );
  }
};

const handleRoleChange = async (userId, role) => {
 
  try {
    dispatch(setLoading(true));
    const res = await updateUserRole(userId, role);
    console.log(res)
   dispatch(setUsers(
  users.map((user) =>
    user._id === userId
      ? {
          ...res.data.user,
          todos: res.data.todos
        }
      : user
  )
));
  } catch (error) {
    dispatch(setError(
      error.response?.data?.message || error.message
    ));
  }finally{
    dispatch(setLoading(false));
  }
};

const handleLogout = async () => {
  try {
    await logout();

    dispatch(logoutUser());

    navigate("/login");

  } catch (error) {
    console.log(
      error.response?.data?.message || error.message
    );
  }
};

const filteredUsers = useMemo(() => {
  const query = search.toLowerCase();

  return users.filter((user) => {
     if (user._id === currentUser?._id) return false;
    return (
      (user.username || user.name || "").toLowerCase().includes(query) ||
      (user.email || "").toLowerCase().includes(query)
    );
  });
}, [users, search,currentUser]);

  return (
    <main className="min-h-screen -mb-6 bg-slate-950 px-4 py-6 text-white sm:px-6">
      <div className="mx-auto max-w-6xl space-y-6">

     
        <header className="flex flex-col gap-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-purple-400">
              <ShieldCheck size={18} />
              <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                Admin Panel
              </span>
            </div>
        
            <h1 className="mt-2 text-3xl font-bold">
              Dashboard <span className="text-purple-500">Overview</span>
            </h1>

            <p className="mt-1 text-sm text-slate-400">
              Manage registered users and their tasks.
            </p>
          </div>
              <div className="mt-3">
  <h2 className="text-lg font-semibold text-white capitalize flex items-center gap-2">
    <User size={20}/>
    {currentUser?.name || "Admin"}
  </h2>

  <p className="mt-1 text-sm text-slate-400 flex items-center gap-2">
     <Mail size={14} />
    {currentUser?.email}
  </p>
</div>


            <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-purple-500/40 bg-purple-500/10 text-purple-400">
              <Users size={26} />
            </div>

            <div>
              <p className="text-sm font-medium text-slate-400">
                Total Users
              </p>

              <h2 className="text-3xl font-bold text-white">
                {filteredUsers.length}
              </h2>

              <p className="text-xs text-slate-500">
                Registered users
              </p>
            </div>
          </div>
        </section>


        <button
  type="button"
  onClick={handleLogout}
  className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-600 disabled:cursor-not-allowed disabled:opacity-60"
>
  <LogOut size={17} />
  Log out
</button>
        </header>

    
      
  
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5">

          <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-white">
                User Management
              </h2>

              <p className="mt-1 text-sm text-slate-400">
                View users and their tasks.
              </p>
            </div>

            <label className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-950 px-3 focus-within:border-purple-500 sm:w-72">
              <Search size={17} className="text-slate-400" />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search users..."
                className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-slate-500"
              />
            </label>
          </div>

      
          <div className="max-h-[650px] space-y-5 overflow-y-auto pr-2">

            {filteredUsers.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-700 px-5 py-12 text-center">
                <Users className="mx-auto mb-3 text-purple-400" size={32} />
                <p className="font-medium text-white">No users found</p>
                <p className="mt-1 text-sm text-slate-400">
                  Registered users will appear here.
                </p>
              </div>
            ) : (
              filteredUsers.map((user) => (
                <div
                  key={user._id}
                  className="rounded-xl border border-slate-700 bg-slate-950 p-4 sm:p-5"
                >

               
                  <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                    <div className="min-w-0">
                      <h3 className="truncate text-lg font-bold text-white">
                        {user.name || "Unknown User"}
                      </h3>

                      <p className="mt-1 flex items-center gap-2 text-sm text-slate-400">
                        <Mail size={14} />
                        <span className="truncate">{user.email}</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                       
                        value={user.role || "user"}
                        onChange={(event) => handleRoleChange(user._id, event.target.value)}
                        className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white outline-none focus:border-purple-500"
                        aria-label={`Role for ${user.name}`}
                      >
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                      </select>
                      <button
                        onClick={() => handleDeleteUser(user._id)}
                        className="flex w-fit shrink-0 items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500/20"
                      >
                        <Trash2 size={16} />
                        
                      </button>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-800 bg-slate-900 p-3">
                    <div className="mb-3 flex items-center justify-between">
                      <h4 className="text-sm font-semibold text-slate-200">
                        User Tasks
                      </h4>

                      <span className="rounded-full bg-purple-500/10 px-3 py-1 text-xs text-purple-400">
                        {user.todos?.length || 0} Tasks
                      </span>
                    </div>

                    <AdminTaskTable tasks={user.todos || []} />
                  </div>

                </div>
              ))
            )}

          </div>
        </section>
      </div>
    </main>
  );
};

export default Admin;
