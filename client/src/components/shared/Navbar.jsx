import React, { useState } from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Button } from '../ui/button';
import { Avatar, AvatarImage } from '../ui/avatar';
import { LogOut, User2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { USER_API_END_POINT } from '../../components/utils/constants';
import { setUser } from '@/redux/authSlice';
import { toast } from 'sonner';
import { MdMenu, MdClose } from 'react-icons/md';
import { Skeleton } from '../ui/skeleton'

// Navbar Component
const Navbar = () => {

    const [menuOpened, setMenuOpened] = useState(false);
    const [profileShow, setProfileShow] = useState(false);
    const toggleMenu = () => setMenuOpened(!menuOpened);
    const { user } = useSelector(store => store.auth);
    const { isLoading } = useSelector(store => store.company);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const logoutHandler = async () => {
        try {
            const res = await axios.get(`${USER_API_END_POINT}/logout`, { withCredentials: true });
            if (res.data.success) {
                dispatch(setUser(null));
                navigate("/");
                toast.success(res.data.message);
            }
        } catch (error) {
            // console.log(error);
            toast.error(error.response.data.message);
        }
    }

    const handlePopOverChange = (open) => {
        if (open) {
            setTimeout(() => {
                setProfileShow(true);
            }, 500);
        } else {
            setProfileShow(false);
        }
    }

    const navLinks = user && user.role === 'recruiter'
        ? [
            { to: '/admin/companies', label: 'Companies' },
            { to: '/admin/jobs', label: 'Jobs' },
        ]
        : [
            { to: '/', label: 'Home' },
            { to: '/jobs', label: 'Jobs' },
            { to: '/roadmaps', label: 'Roadmaps' },
            { to: '/browse', label: 'Browse' },
            { to: '/saved-jobs', label: 'Saved Jobs' },
        ];

    return (
        <div className='sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border'>
            <div className='flex items-center justify-between mx-auto max-w-7xl h-16 gap-4 px-1'>
                <Link to="/">
                    <h1 className='font-display text-2xl font-bold'>Job<span className='text-highlight'>Hive</span></h1>
                </Link>
                <div className='flex items-center gap-2 sm:gap-6'>
                    <ul className='hidden md:flex font-medium items-center gap-6 text-sm'>
                        {navLinks.map((link) => (
                            <li key={link.to}>
                                <Link to={link.to} className='text-foreground/80 transition-colors hover:text-brand'>{link.label}</Link>
                            </li>
                        ))}
                    </ul>

                    {/* mobile toggle */}
                    {menuOpened
                        ? <MdClose onClick={() => toggleMenu(false)} className='visible md:hidden h-7 w-7 cursor-pointer text-foreground' />
                        : <MdMenu onClick={() => toggleMenu(true)} className='visible md:hidden h-7 w-7 cursor-pointer text-foreground' />
                    }
                    {menuOpened && (
                        <ul className='flex flex-col items-start fixed top-16 right-4 p-6 bg-white font-medium shadow-xl w-60 transition-all duration-300 rounded-2xl gap-4 border border-border z-50'>
                            {navLinks.map((link) => (
                                <li key={link.to}>
                                    <Link to={link.to} onClick={() => setMenuOpened(false)} className='text-foreground/80 transition-colors hover:text-brand'>{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    )}

                    {
                        !user ? (
                            <div className='flex items-center gap-2'>
                                <Link to="/login"><Button variant="outline" className="h-9 px-4">Login</Button></Link>
                                <Link to="/signup"><Button className="h-9 px-4 bg-brand hover:bg-brand-dark">Signup</Button></Link>
                            </div>
                        ) : (
                            <Popover onOpenChange={handlePopOverChange}>
                                <PopoverTrigger asChild>
                                    <Avatar className="cursor-pointer ring-2 ring-brand-soft">
                                        {
                                          isLoading ? <Skeleton className="w-10 h-10 rounded-full bg-gray-400" /> : <AvatarImage src={user?.profile?.profilePhoto} alt="@shadcn" />
                                        }
                                    </Avatar>
                                </PopoverTrigger>
                                <PopoverContent className="w-80 p-4 mr-5 shadow-lg rounded-xl bg-white">
                                    <div className="flex items-center gap-4">
                                        {profileShow ? (
                                            <Avatar className="w-12 h-12">
                                                <AvatarImage
                                                    src={user?.profile?.profilePhoto || "https://www.pngplay.com/wp-content/uploads/12/User-Avatar-Profile-Transparent-Free-PNG-Clip-Art.png"}
                                                    alt="Profile Photo"
                                                />
                                            </Avatar>
                                        ) : (
                                            <Skeleton className="w-12 h-12 rounded-full bg-gray-300" />
                                        )}
                                        <div className="flex flex-col">
                                            <h4 className="font-semibold text-lg">{user?.fullname}</h4>
                                            <p className="text-sm text-gray-500">{user?.profile?.bio}</p>
                                        </div>
                                    </div>

                                    {/* Divider */}
                                    <hr className="border-gray-300 my-3" />

                                    <div className="flex flex-col gap-3 text-gray-700">
                                        {user && user.role === "student" && (
                                            <Link to="/profile" className="flex items-center gap-2 hover:text-black transition">
                                                <User2 className="w-5 h-5" />
                                                <span>View Profile</span>
                                            </Link>
                                        )}
                                        <button onClick={logoutHandler} className="flex items-center gap-2">
                                            <LogOut className="w-5 h-5" />
                                            <span>Logout</span>
                                        </button>
                                    </div>
                                </PopoverContent>

                            </Popover>
                        )
                    }

                </div>
            </div>

        </div>
    )
}

export default Navbar
