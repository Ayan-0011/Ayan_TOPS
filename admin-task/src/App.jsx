import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Adminlogin from './Admin/Adminlogin';
import Layout from './Admin/components/Layout';
import Dashbord from './Admin/pages/Dashbord';
import Manage_user from './Admin/pages/Manage_user';
import Add_user from './Admin/pages/Add_user';
import Before_login from './Protected/Before_login';
import After_login from './Protected/After_login';

const App = () => {
    return (
        <BrowserRouter>
            <Toaster position="top-right" />
            <Routes>
                <Route element={<Before_login />}>
                    <Route path="/" element={<Adminlogin />} />
                </Route>
                <Route element={<After_login />}>
                    <Route element={<Layout />}>
                        <Route path="/dashboard" element={<Dashbord />} />
                        <Route path="/manage_user" element={<Manage_user />} />
                        <Route path="/add_user" element={<Add_user />} />
                    </Route>
                </Route>
            </Routes>
        </BrowserRouter>
    );
};

export default App;
