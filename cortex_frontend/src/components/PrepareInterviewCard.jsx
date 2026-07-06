import { X } from 'lucide-react';
import { useEffect, useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router';
import axios from '../api/axios';
import useAxiosPrivate from '../hooks/useAxiosPrivate';

const PrepareInterviewCard = ({ setIsPreparing }) => {
    const [roles, setRoles] = useState([]);
    const [selectedRole, setSelectedRole] = useState('');
    const [selectedDifficulty, setSelectedDifficulty] = useState('');
    const [skills, setSkills] = useState([]);
    const [selectedSkills, setSelectedSkills] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [permissionGranted, setPermissionGranted] = useState(false);
    const [error, setError] = useState(null);

    const axiosPrivate = useAxiosPrivate();
    const navigate = useNavigate();

    useEffect(() => {
        let mounted = true;
        const fetchAll = async () => {
            try {
                const [rolesRes, allSkillsRes, userSkillsRes] = await Promise.all([
                    axios.get('interview/getroles/'),
                    axios.get('userdetails/getAllSkills/'),
                    axiosPrivate.get('/userdetails/get/')
                ]);

                if (!mounted) return;

                setRoles(rolesRes.data?.response_data?.roles || []);
                setSkills(allSkillsRes.data?.response_data?.skills || []);
                setSelectedSkills(userSkillsRes.data?.response_data?.skills || []);
                await requestMicrophoneAccess(); // Request microphone access on component mount
            } catch (error) {
            }
        };

        fetchAll();
        return () => { mounted = false };
    }, [axiosPrivate]);

    const searchSkill = useCallback((e) => {
        setSearchTerm(e.target.value || '');
    }, []);

    const filteredSkills = useMemo(() => {
        if (!searchTerm) return [];
        const term = searchTerm.toLowerCase();
        return skills.filter(skill => skill.toLowerCase().includes(term));
    }, [searchTerm, skills]);

    const addSkillFromSuggestion = useCallback((skill) => {
        setSelectedSkills(prev => (prev.includes(skill) ? prev : [...prev, skill]));
        setSearchTerm('');
    }, []);

    const requestMicrophoneAccess = async () => {
        try {
            // Request access to the microphone
            await navigator.mediaDevices.getUserMedia({ audio: true, video: false });

            // If successful, the permission is granted
            setPermissionGranted(true);
        } catch (err) {
            // If the user denies permission or an error occurs
            setPermissionGranted(false);
            setError('Microphone access is required to start the interview. Please allow access and try again.');
        }
    };

    const startInterview = useCallback(async () => {
        if (!selectedRole || selectedSkills.length === 0 || !selectedDifficulty || !permissionGranted) {
            return;
        }

        setIsLoading(true);

        try {
            const res = await axiosPrivate.post('/interview/prepareInterview/', {
                skills: selectedSkills,
                role: selectedRole,
                difficulty_level: selectedDifficulty
            });
            navigate(`/interview/${res.data?.response_data?.session_id}/`);
        } catch (error) {
            console.error('Error starting interview');
        } finally {
            setIsLoading(false);
        }
    }, [selectedRole, selectedSkills, selectedDifficulty, axiosPrivate, navigate]);



    return (
        <div className="fixed inset-0 z-51 flex items-center justify-center bg-black/50 backdrop-blur-sm unselectable">
            <div className="relative bg-white w-[95%] max-w-4xl max-h-[90%] rounded-2xl shadow-2xl overflow-hidden">
                <div className="flex flex-col md:flex-row h-full">
                    {/* Left: form content */}
                    <div className="w-full md:w-7/9 p-4 overflow-auto">
                        <div className="flex items-start justify-between">
                            <h2 className="text-2xl font-medium">Prepare Interview</h2>
                            <button onClick={() => setIsPreparing(false)} className=" rounded-md text-gray-500 hover:bg-gray-100">
                                <X />
                            </button>
                        </div>

                        <p className="text-xs text-gray-600">Configure role, difficulty and pick the skills you want to focus on.</p>

                        <div className="mt-4 grid grid-cols-1 gap-4">
                            <label className="flex flex-col">
                                <span className="text-sm font-medium text-gray-700">Role</span>
                                <select name="role" onChange={(e) => setSelectedRole(e.target.value)} className=" p-1 border border-gray-300 rounded-lg bg-white focus:ring-1 focus:ring-blue-500 focus:border-blue-500 focus:outline-none shadow-sm hover:shadow-md transition duration-200 text-md">
                                        <option key="default" value="">Select a role</option>
                                        {roles.map((role) => (
                                            <option key={role} value={role}>{role}</option>
                                        ))}
                                </select>
                            </label>

                            <label className="flex flex-col">
                                <span className="text-sm font-medium text-gray-700">Difficulty</span>
                                <select name="difficulty_level" onChange={(e) => setSelectedDifficulty(e.target.value)} className="p-1 border border-gray-300 rounded-lg bg-white focus:ring-1 focus:ring-blue-500 focus:border-blue-500 focus:outline-none shadow-sm hover:shadow-md transition duration-200 text-md">
                                    <option key="Default" value="">Select Difficulty Level</option>
                                    <option key="Easy" value="Easy">Easy</option>
                                    <option key="Medium" value="Medium">Medium</option>
                                    <option key="Hard" value="Hard">Hard</option>
                                </select>
                            </label>

                            <div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium text-gray-700">Skills</span>
                                    <span className="text-xs text-gray-500">{selectedSkills.length} selected</span>
                                </div>


                                <div className="relative">
                                    <input
                                        type="text"
                                        className="p-1 border border-gray-300 rounded-lg bg-white w-full focus:ring-1 focus:ring-blue-500 focus:border-blue-500 focus:outline-none shadow-sm hover:shadow-md transition duration-200 text-md"
                                        placeholder="Search skills..."
                                        value={searchTerm}
                                        onChange={searchSkill}
                                    />

                                    {/* skills list */}
                                    {filteredSkills.length > 0 && (
                                        <div className="absolute left-0 right-0 mt-1 z-50 bg-white border border-gray-300 rounded-md shadow-md max-h-48 overflow-auto">
                                            {filteredSkills.map((skill) => (
                                                <button
                                                    key={skill}
                                                    onClick={() => addSkillFromSuggestion(skill)}
                                                    className="w-full text-left px-3 py-2 hover:bg-gray-100 text-xs focus:bg-blue-100 focus:outline-none"
                                                >
                                                    {skill}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* selected skill box */}
                                <div className="mt-3 flex flex-wrap gap-2 overflow-y-auto min-h-30 max-h-50 border border-gray-300 p-2 rounded-md custom-scroll">
                                    {selectedSkills.length === 0 && <div className="text-sm text-gray-500 mt-2">No skills selected.</div>}
                                    {selectedSkills.map((skill, index) => (
                                        <button
                                            key={index}
                                            onClick={() => setSelectedSkills(prev => prev.filter((s) => s !== skill))}
                                            className="max-h-7 px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-[11px] mr-1 mb-1 hover:bg-blue-200 cursor-pointer focus:ring-1 focus:ring-blue-500 focus:outline-none"
                                        >
                                            {skill} <span className="ml-1">×</span>
                                        </button>
                                    ))}
                                </div>

                            </div>
                            <span className='text-red-400 font-semibold'>{error ? error : null}</span>

                            <div className="mt-4 flex gap-3">
                                <button type='submit' onClick={startInterview} className={`px-2 py-1 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-sm ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}>{isLoading ? "starting..." : "Start Interview"}</button>
                                <button onClick={() => setIsPreparing(false)} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 focus:ring-1 focus:ring-gray-300 focus:border-gray-300 focus:outline-none transition duration-200 text-sm">Cancel</button>
                            </div>
                        </div>
                    </div>

                    {/* Right: illustrative panel */}
                    <div className="hidden md:flex md:w-1/3 bg-linear-to-b from-blue-50 to-white p-6 items-center justify-center">
                        <div className="text-center">
                            <div className="mb-4 inline-flex items-center justify-center size-14 rounded-full bg-blue-100 text-blue-600">
                                {/* simple icon placeholder */}
                                <X />
                            </div>
                            <h3 className="text-md font-semibold">Ready to practice?</h3>
                            <p className="mt-2 text-sm text-gray-600">Pick roles and skills to tailor your mock interview experience.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PrepareInterviewCard
