import React, { useState, useEffect, useRef } from 'react';
import { 
  BookOpen, Users, Calendar, Clock, MapPin, CreditCard, 
  CheckCircle, AlertCircle, ChevronRight, Search, FileText, 
  BarChart2, Download, Award, RefreshCw, Plus, Edit, Trash2, X, Save,
  Link as LinkIcon, ExternalLink, ArrowRight, Monitor, PlayCircle, ShieldCheck, Lock, Filter,
  QrCode, Camera, UserCheck, UserX, Scan, FileCode
} from 'lucide-react';

/**
 * MOCK DATA & CONFIG
 */
const USE_MOCK_API = false; 
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxbKNLbM-zYs0f3YOUP5wLGeEysssvEdatxQMvD5bRqnSelPnsI_B7NG3KQwi5-_S9k/exec";
const ADMIN_PASSWORD = "09876";

// Update Mock Data to include materials_url
let MOCK_COURSES_DATA = [
  {
    course_id: "C001",
    course_title: "Advanced React & Modern State Management",
    category: "Software Development",
    description: "เรียนรู้ React Hooks, Context API และ Redux Toolkit แบบเจาะลึก พร้อมทำ Workshop จริง",
    start_date: "2024-03-15",
    end_date: "2024-03-17",
    hours: 18,
    price: 5900,
    format: "Onsite",
    location: "อาคารคอมพิวเตอร์ ชั้น 5 ม.บูรพา",
    seats_total: 30,
    seats_left: 5,
    status: "Open",
    tags: ["Programming", "Frontend"],
    materials_url: "https://drive.google.com/drive/folders/mock-materials-c001"
  },
  {
    course_id: "C002",
    course_title: "Data Analytics with Python",
    category: "Data Science",
    description: "ปูพื้นฐาน Python เพื่อการวิเคราะห์ข้อมูล การใช้ Pandas และ Visualization เบื้องต้น",
    start_date: "2024-04-01",
    end_date: "2024-04-02",
    hours: 12,
    price: 3500,
    format: "Online",
    location: "Zoom Meeting",
    seats_total: 50,
    seats_left: 45,
    status: "Open",
    tags: ["Data", "Python"],
    materials_url: ""
  },
  {
    course_id: "C003",
    course_title: "UX/UI Design Thinking Workshop",
    category: "Design",
    description: "กระบวนการคิดเชิงออกแบบ สร้าง Prototype และทดสอบกับผู้ใช้งานจริง",
    start_date: "2024-03-20",
    end_date: "2024-03-21",
    hours: 14,
    price: 4500,
    format: "Onsite",
    location: "Creative Space Room 202",
    seats_total: 20,
    seats_left: 0,
    status: "Full",
    tags: ["Design", "UX/UI"]
  }
];

const MOCK_REGISTRATIONS = [
  {
    registration_id: "REG-20240301-0012",
    applicant_name: "สมชาย ใจดี",
    course_id: "C001", 
    course_title: "Advanced React & Modern State Management",
    amount: 5900,
    payment_status: "paid",
    registration_status: "active",
    checkin_status: "pending",
    reference_no: "TRX-99887766",
    proof_url: "https://example.com/slip1.jpg",
    register_date: "2024-03-01T10:00:00",
    email_status: "sent",
    certificate_url: null,
    invoice_no: "INV-2024-001",
    invoice_url: "https://example.com/inv-001.pdf",
    materials_url: "https://drive.google.com/..." 
  }
];

// --- Utility Functions ---
const formatCurrency = (amount) => new Intl.NumberFormat('th-TH', { style: 'currency', currency: 'THB' }).format(Number(amount) || 0);
const formatDate = (dateString) => !dateString ? "-" : new Date(dateString).toLocaleDateString('th-TH', { year: 'numeric', month: 'long', day: 'numeric' });
const formatDateTime = (dateString) => !dateString ? "-" : new Date(dateString).toLocaleDateString('th-TH', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute:'2-digit' });

// --- API Handler ---
const apiCall = async (action, payload = {}) => {
  if (USE_MOCK_API) {
    await new Promise(resolve => setTimeout(resolve, 600));
    if(action === 'listCourses') return { success: true, data: MOCK_COURSES_DATA };
    return { success: true, data: [] }; 
  } else {
    try {
      const response = await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action, ...payload })
      });
      return await response.json();
    } catch (error) {
      console.error("API Error:", error);
      return { success: false, message: "Connection error" };
    }
  }
};

// --- Components ---

const LandingPage = ({ onNavigate, courses }) => {
    return (
        <div className="animate-fade-in pb-10">
            <div className="relative overflow-hidden bg-gradient-to-b from-indigo-50/80 to-white pt-16 pb-24 md:pt-24 md:pb-32">
                <div className="max-w-6xl mx-auto px-4 text-center relative z-10">
                    <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-indigo-100 rounded-full px-4 py-1.5 mb-8 shadow-sm">
                        <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
                        <span className="text-xs font-medium text-indigo-800">เปิดรับสมัครรอบใหม่ ประจำปี 2569</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 tracking-tight leading-tight">
                        ระบบรับสมัครอบรม<br className="hidden md:block"/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-600">เพื่อพัฒนาศักยภาพบุคลากร</span>
                    </h1>
                    <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
                        แพลตฟอร์มกลางสำหรับบุคลากรและบุคคลทั่วไป สมัครอบรม พัฒนาทักษะ และติดตามสถานะการเข้าร่วมได้ในที่เดียว
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <button 
                            onClick={() => onNavigate('wizard')}
                            className="px-8 py-3.5 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 shadow-lg shadow-indigo-200 hover:shadow-indigo-300 transition-all flex items-center justify-center gap-2"
                        >
                            สมัครอบรมทันที <ArrowRight size={18}/>
                        </button>
                        <button 
                            onClick={() => onNavigate('status')}
                            className="px-8 py-3.5 bg-white text-indigo-700 border border-indigo-200 rounded-full font-medium hover:bg-indigo-50 hover:border-indigo-300 transition-all flex items-center justify-center gap-2 shadow-sm"
                        >
                            <UserCheck size={18}/> ตรวจสอบสถานะ / เข้าเรียน
                        </button>
                    </div>
                </div>
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-0 pointer-events-none opacity-30">
                    <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-blue-200/40 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-200/40 rounded-full blur-3xl"></div>
                </div>
            </div>
            
            {/* Course Highlights */}
            <div id="courses-section" className="max-w-6xl mx-auto px-4 py-16">
                <div className="flex justify-between items-end mb-10">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">หลักสูตรแนะนำ</h2>
                        <p className="text-gray-500 text-sm">หลักสูตรที่กำลังเปิดรับสมัครและได้รับความนิยม</p>
                    </div>
                    <button onClick={() => onNavigate('wizard')} className="text-indigo-600 font-medium hover:text-indigo-800 flex items-center gap-1 text-sm">
                        ไปที่หน้าสมัคร <ChevronRight size={16}/>
                    </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {courses.map((course) => (
                        <div 
                            key={course.course_id} 
                            onClick={() => onNavigate('wizard')} 
                            className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden flex flex-col h-full"
                        >
                            <div className="h-40 bg-gradient-to-r from-slate-100 to-slate-200 relative p-6 flex flex-col justify-between group-hover:from-indigo-50 group-hover:to-blue-50 transition-colors">
                                <span className="self-end bg-white/60 backdrop-blur text-xs px-2 py-1 rounded-full border border-white/50 text-gray-600">
                                    {course.category}
                                </span>
                                <div className="p-3 bg-white rounded-xl w-fit shadow-sm">
                                    {course.format === 'Online' ? <Monitor className="text-indigo-600"/> : <Users className="text-orange-500"/>}
                                </div>
                            </div>
                            <div className="p-6 flex-1 flex flex-col">
                                <div className="flex justify-between items-start mb-2">
                                    <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded ${course.status === 'Open' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                        {course.status}
                                    </span>
                                </div>
                                <h3 className="font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors line-clamp-1">
                                    {course.course_title}
                                </h3>
                                {/* Shortened description to 1 line for brevity */}
                                <p className="text-sm text-gray-500 mb-4 line-clamp-1">{course.description}</p>
                                <div className="mt-auto pt-4 border-t border-gray-50 flex justify-between items-center text-sm">
                                    <span className="text-gray-500 flex items-center gap-1"><Calendar size={14}/> {new Date(course.start_date).toLocaleDateString('th-TH', {day:'numeric', month:'short'})}</span>
                                    <span className="font-bold text-indigo-600">{formatCurrency(course.price)}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* How It Works */}
            <div className="bg-gray-50 py-20 border-y border-gray-100">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-2xl font-bold text-gray-900 mb-3">ขั้นตอนการสมัคร</h2>
                        <p className="text-gray-500">เริ่มต้นง่ายๆ เพียง 3 ขั้นตอน</p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                        {/* Connecting Line (Desktop) */}
                        <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-0.5 bg-gray-200 -z-0"></div>

                        {[
                            { icon: <Search size={24}/>, title: "1. เลือกหลักสูตร", desc: "ค้นหาและเลือกหลักสูตรที่ท่านสนใจ" },
                            { icon: <Edit size={24}/>, title: "2. กรอกข้อมูล", desc: "กรอกรายละเอียดผู้สมัครและยืนยัน" },
                            { icon: <ShieldCheck size={24}/>, title: "3. ชำระเงิน & รอเรียน", desc: "แนบหลักฐานและรอรับอีเมลยืนยัน" }
                        ].map((step, idx) => (
                            <div key={idx} className="relative z-10 flex flex-col items-center text-center">
                                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-100 mb-6 group hover:border-indigo-200 transition-colors">
                                    <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all">
                                        {step.icon}
                                    </div>
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                                <p className="text-sm text-gray-500 max-w-xs">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="max-w-4xl mx-auto px-4 py-24 text-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">พร้อมเริ่มต้นการเรียนรู้แล้วหรือยัง?</h2>
                <p className="text-gray-600 mb-8">เรามีหลักสูตรหลากหลายเพื่อพัฒนาทักษะของคุณให้ก้าวทันโลก</p>
                <button 
                    onClick={() => onNavigate('wizard')}
                    className="px-10 py-4 bg-gray-900 text-white rounded-full font-medium hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                >
                    ดูหลักสูตรทั้งหมด
                </button>
            </div>

            {/* Simple Footer */}
            <footer className="border-t border-gray-200 bg-white pt-12 pb-8">
                <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="text-center md:text-left">
                        <div className="flex items-center gap-2 justify-center md:justify-start mb-2">
                            <div className="bg-indigo-600 text-white p-1 rounded-md">
                                <BookOpen size={16} />
                            </div>
                            <span className="font-bold text-lg tracking-tight text-indigo-900">UniCourse<span className="text-indigo-600">Reg</span></span>
                        </div>
                        <p className="text-sm text-gray-500">© 2024 University Training Center. All rights reserved.</p>
                    </div>
                    <div className="flex gap-6 text-sm text-gray-500">
                        <a href="#" className="hover:text-indigo-600 transition-colors">ติดต่อเรา</a>
                        <a href="#" className="hover:text-indigo-600 transition-colors">เงื่อนไขการใช้งาน</a>
                        <a href="#" className="hover:text-indigo-600 transition-colors">ความเป็นส่วนตัว</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

const UserStatusPage = ({ onBack, onAction }) => {
    const [search, setSearch] = useState('');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!search) return;
        setLoading(true);
        const res = await apiCall('checkUserStatus', { search_term: search });
        setLoading(false);
        if (res.success && res.data.length > 0) {
            setResult(res.data);
        } else {
            setResult([]);
            alert('ไม่พบข้อมูลการสมัคร');
        }
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-12 animate-fade-in">
            <button onClick={onBack} className="text-gray-500 hover:text-indigo-600 mb-6 flex items-center gap-1">
                <ChevronRight className="rotate-180" size={16}/> กลับหน้าหลัก
            </button>
            
            <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">ตรวจสอบสถานะการสมัคร</h2>
                <p className="text-gray-500">กรอกอีเมล หรือ เลขบัตรประชาชน เพื่อค้นหาข้อมูลของคุณ</p>
            </div>

            <form onSubmit={handleSearch} className="max-w-xl mx-auto mb-12 relative">
                <input 
                    type="text" 
                    placeholder="example@email.com หรือ เลขบัตรประชาชน" 
                    className="w-full pl-6 pr-14 py-4 rounded-full border border-gray-200 shadow-md focus:ring-2 focus:ring-indigo-500 outline-none text-lg"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <button 
                    type="submit" 
                    disabled={loading}
                    className="absolute right-2 top-2 p-2.5 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-colors"
                >
                    {loading ? <RefreshCw className="animate-spin" size={20}/> : <Search size={20}/>}
                </button>
            </form>

            {result && (
                <div className="space-y-6">
                    {result.length === 0 ? (
                        <p className="text-center text-gray-400">ไม่พบข้อมูล</p>
                    ) : (
                        result.map((reg, i) => (
                            <div key={i} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col md:flex-row justify-between gap-6 hover:shadow-md transition-shadow">
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase ${
                                            reg.payment_status === 'paid' ? 'bg-green-100 text-green-700' : 
                                            reg.payment_status === 'pending' ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-600'
                                        }`}>
                                            {reg.payment_status === 'paid' ? 'ชำระแล้ว' : 'รอตรวจสอบ'}
                                        </span>
                                        <span className="text-xs text-gray-400 font-mono">{reg.registration_id}</span>
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-1">{reg.course_title}</h3>
                                    <p className="text-sm text-gray-500 mb-4">{reg.applicant_name} • ลงทะเบียนเมื่อ {formatDate(reg.register_date)}</p>
                                    
                                    <div className="flex flex-wrap gap-2">
                                        {reg.invoice_url ? (
                                            <a href={reg.invoice_url} target="_blank" rel="noreferrer" className="flex items-center gap-1 px-3 py-1.5 bg-gray-50 text-gray-700 rounded-lg text-sm hover:bg-gray-100 border border-gray-200">
                                                <FileText size={16}/> ใบแจ้งหนี้ ({reg.invoice_no})
                                            </a>
                                        ) : (
                                            reg.payment_status === 'paid' && <span className="text-xs text-gray-400 self-center">กำลังจัดทำใบเสร็จ...</span>
                                        )}
                                        
                                        {reg.certificate_url && (
                                            <a href={reg.certificate_url} target="_blank" rel="noreferrer" className="flex items-center gap-1 px-3 py-1.5 bg-yellow-50 text-yellow-700 rounded-lg text-sm hover:bg-yellow-100 border border-yellow-200">
                                                <Award size={16}/> ใบประกาศนียบัตร
                                            </a>
                                        )}
                                    </div>
                                </div>

                                <div className="flex flex-col items-start md:items-end justify-center gap-3 min-w-[200px]">
                                    {reg.materials_url ? (
                                        <a 
                                            href={reg.materials_url} 
                                            target="_blank" 
                                            rel="noreferrer" 
                                            className="w-full md:w-auto px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 flex items-center justify-center gap-2 shadow-sm transition-all"
                                        >
                                            <PlayCircle size={20}/> เข้าสู่บทเรียน / สื่อการสอน
                                        </a>
                                    ) : (
                                        <button disabled className="w-full md:w-auto px-6 py-3 bg-gray-100 text-gray-400 rounded-xl font-medium flex items-center justify-center gap-2 cursor-not-allowed">
                                            <Lock size={18}/> สื่อการสอน (ชำระเงินก่อน)
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
};

const AdminCourses = ({ courses, onAction, refreshing }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCourse, setEditingCourse] = useState(null);

    const handleAdd = () => {
        setEditingCourse({ 
            course_title: '', category: '', description: '', 
            start_date: '', end_date: '', hours: 6, price: 0,
            format: 'Onsite', location: '', seats_total: 30, status: 'Open', materials_url: ''
        });
        setIsModalOpen(true);
    };
    
    const handleEdit = (course) => {
        setEditingCourse({ ...course });
        setIsModalOpen(true);
    };

    const handleSave = () => {
        if (!editingCourse.course_title) return;
        onAction('saveCourse', {
            ...editingCourse,
            price: Number(editingCourse.price),
            seats_total: Number(editingCourse.seats_total),
            hours: Number(editingCourse.hours)
        });
        setIsModalOpen(false);
        setEditingCourse(null);
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden animate-fade-in">
             <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                <h3 className="font-bold text-gray-800">จัดการหลักสูตร</h3>
                <div className="flex gap-2">
                     <button onClick={handleAdd} className="flex items-center gap-1 px-3 py-1.5 text-sm bg-indigo-600 text-white rounded hover:bg-indigo-700">
                        <Plus size={14}/> เพิ่มหลักสูตร
                    </button>
                    <button onClick={refreshing} className="p-1.5 text-gray-500 hover:text-indigo-600"><RefreshCw size={18}/></button>
                </div>
            </div>
            
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-200">
                        <tr>
                            <th className="p-4">รหัส</th>
                            <th className="p-4">ชื่อหลักสูตร</th>
                            <th className="p-4">สถานะ</th>
                            <th className="p-4">รูปแบบ</th>
                            <th className="p-4">สื่อการสอน</th>
                            <th className="p-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {courses.map((c, i) => (
                            <tr key={i} className="hover:bg-gray-50">
                                <td className="p-4 font-mono text-xs text-gray-500">{c.course_id}</td>
                                <td className="p-4 font-medium text-gray-800 max-w-[200px] truncate">{c.course_title}</td>
                                <td className="p-4"><span className={`px-2 py-0.5 rounded text-xs ${c.status==='Open'?'bg-green-100 text-green-700':'bg-red-100'}`}>{c.status}</span></td>
                                <td className="p-4 text-gray-600">{c.format}</td>
                                <td className="p-4">
                                    {c.materials_url ? <a href={c.materials_url} target="_blank" className="text-indigo-600"><LinkIcon size={16}/></a> : <span className="text-gray-400">-</span>}
                                </td>
                                <td className="p-4 text-right flex justify-end gap-2">
                                    <button onClick={() => handleEdit(c)} className="text-indigo-600 hover:bg-indigo-50 p-1 rounded"><Edit size={16}/></button>
                                    <button onClick={() => { if(window.confirm('ยืนยัน?')) onAction('deleteCourse', c); }} className="text-red-500 hover:bg-red-50 p-1 rounded"><Trash2 size={16}/></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden animate-fade-in max-h-[90vh] overflow-y-auto">
                        <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between">
                            <h3 className="font-bold">จัดการหลักสูตร</h3>
                            <button onClick={() => setIsModalOpen(false)}><X size={20}/></button>
                        </div>
                        <div className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">ชื่อหลักสูตร</label>
                                <input className="w-full border rounded p-2" value={editingCourse.course_title} onChange={e => setEditingCourse({...editingCourse, course_title: e.target.value})}/>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">หมวดหมู่</label>
                                    <input className="w-full border rounded p-2" value={editingCourse.category} onChange={e => setEditingCourse({...editingCourse, category: e.target.value})}/>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">ราคา</label>
                                    <input type="number" className="w-full border rounded p-2" value={editingCourse.price} onChange={e => setEditingCourse({...editingCourse, price: e.target.value})}/>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">จำนวนชั่วโมง</label>
                                    <input type="number" className="w-full border rounded p-2" value={editingCourse.hours} onChange={e => setEditingCourse({...editingCourse, hours: e.target.value})}/>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">จำนวนที่นั่ง</label>
                                    <input type="number" className="w-full border rounded p-2" value={editingCourse.seats_total} onChange={e => setEditingCourse({...editingCourse, seats_total: e.target.value})}/>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">รูปแบบ</label>
                                    <select className="w-full border rounded p-2" value={editingCourse.format} onChange={e => setEditingCourse({...editingCourse, format: e.target.value})}>
                                        <option value="Onsite">Onsite</option>
                                        <option value="Online">Online</option>
                                        <option value="Hybrid">Hybrid</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">สถานะ</label>
                                    <select className="w-full border rounded p-2" value={editingCourse.status} onChange={e => setEditingCourse({...editingCourse, status: e.target.value})}>
                                        <option value="Open">Open</option>
                                        <option value="Full">Full</option>
                                        <option value="Closed">Closed</option>
                                    </select>
                                </div>
                            </div>

                             <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">วันเริ่ม</label>
                                    <input type="date" className="w-full border rounded p-2" value={editingCourse.start_date?.split('T')[0]} onChange={e => setEditingCourse({...editingCourse, start_date: e.target.value})}/>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">วันสิ้นสุด</label>
                                    <input type="date" className="w-full border rounded p-2" value={editingCourse.end_date?.split('T')[0]} onChange={e => setEditingCourse({...editingCourse, end_date: e.target.value})}/>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">สถานที่</label>
                                <input className="w-full border rounded p-2" value={editingCourse.location} onChange={e => setEditingCourse({...editingCourse, location: e.target.value})}/>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1 text-indigo-700">ลิงก์สื่อการสอน / เอกสาร (Google Drive/YouTube)</label>
                                <input 
                                    className="w-full border border-indigo-200 rounded p-2 bg-indigo-50/50" 
                                    placeholder="https://..."
                                    value={editingCourse.materials_url || ''} 
                                    onChange={e => setEditingCourse({...editingCourse, materials_url: e.target.value})}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">คำอธิบาย</label>
                                <textarea className="w-full border rounded p-2 h-24" value={editingCourse.description} onChange={e => setEditingCourse({...editingCourse, description: e.target.value})}/>
                            </div>

                        </div>
                        <div className="p-4 border-t flex justify-end gap-2">
                            <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-gray-600">ยกเลิก</button>
                            <button onClick={handleSave} className="px-4 py-2 bg-indigo-600 text-white rounded">บันทึก</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const AdminRegistrations = ({ registrations, courses, onAction, refreshing }) => {
    const [filterCourse, setFilterCourse] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    
    // Status colors mapping
    const getPaymentStatusColor = (s) => {
        if (s === 'paid') return 'bg-green-100 text-green-700 border-green-200';
        if (s === 'pending') return 'bg-orange-100 text-orange-700 border-orange-200';
        if (s === 'rejected') return 'bg-red-100 text-red-700 border-red-200';
        return 'bg-gray-100 text-gray-700 border-gray-200';
    };

    const getRegStatusColor = (s) => {
        if (s === 'active' || s === 'completed') return 'text-green-600';
        if (s === 'expired' || s === 'cancelled') return 'text-red-500';
        return 'text-gray-500';
    };

    const filteredRegs = registrations.filter(reg => {
        const matchesCourse = filterCourse === 'all' || reg.course_id === filterCourse;
        const matchesSearch = (reg.applicant_name && reg.applicant_name.toLowerCase().includes(searchTerm.toLowerCase())) || (reg.registration_id && reg.registration_id.toLowerCase().includes(searchTerm.toLowerCase()));
        return matchesCourse && matchesSearch;
    });

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden animate-fade-in">
            {/* Header / Toolbar */}
            <div className="p-4 border-b border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
                <h3 className="font-bold text-gray-800 whitespace-nowrap">รายการสมัครทั้งหมด</h3>
                
                {/* Search & Filter Controls */}
                <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
                    {/* Course Filter */}
                    <div className="relative">
                        <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16}/>
                        <select 
                            className="pl-9 pr-4 py-2 border rounded-lg text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full md:w-64 appearance-none"
                            value={filterCourse}
                            onChange={(e) => setFilterCourse(e.target.value)}
                        >
                            <option value="all">ทุกหลักสูตร</option>
                            {courses.map(c => (
                                <option key={c.course_id} value={c.course_id}>
                                    {c.course_title.length > 30 ? c.course_title.substring(0,30) + '...' : c.course_title}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Search Input */}
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16}/>
                        <input 
                            type="text" 
                            placeholder="ค้นหาชื่อ หรือ เลขทะเบียน..." 
                            className="pl-9 pr-4 py-2 border rounded-lg text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full md:w-64"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="flex gap-2">
                        <button onClick={() => onAction('export')} className="flex items-center gap-1 px-3 py-2 text-sm border rounded hover:bg-gray-50 whitespace-nowrap">
                            <Download size={14}/> CSV
                        </button>
                        <button onClick={refreshing} className="p-2 text-gray-500 hover:text-indigo-600 border rounded hover:bg-gray-50"><RefreshCw size={16}/></button>
                    </div>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-200">
                        <tr>
                            <th className="p-4">Reg ID</th>
                            <th className="p-4">ผู้สมัคร</th>
                            <th className="p-4">หลักสูตร</th>
                            <th className="p-4">การชำระเงิน</th>
                            <th className="p-4">สถานะลงทะเบียน</th>
                            <th className="p-4">เอกสาร</th>
                            <th className="p-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {filteredRegs.map((reg, i) => (
                            <tr key={i} className="hover:bg-gray-50 transition-colors">
                                <td className="p-4 font-mono text-xs">{reg.registration_id}</td>
                                <td className="p-4">
                                    <div className="font-medium">{reg.applicant_name}</div>
                                </td>
                                <td className="p-4 text-gray-600 truncate max-w-[150px]">{reg.course_title}</td>
                                <td className="p-4">
                                    <div className="flex flex-col gap-1">
                                        <select 
                                            value={reg.payment_status}
                                            onChange={(e) => onAction('updatePaymentStatus', { registration_id: reg.registration_id, payment_status: e.target.value })}
                                            className={`px-2 py-1 rounded-md text-xs font-medium border cursor-pointer focus:ring-2 focus:ring-indigo-200 outline-none ${getPaymentStatusColor(reg.payment_status)}`}
                                        >
                                            <option value="pending">Pending</option>
                                            <option value="paid">Paid</option>
                                            <option value="rejected">Rejected</option>
                                        </select>
                                    </div>
                                </td>
                                <td className="p-4">
                                    <span className={`text-xs font-bold uppercase ${getRegStatusColor(reg.registration_status)}`}>
                                        {reg.registration_status}
                                    </span>
                                </td>
                                <td className="p-4 flex gap-2">
                                    {reg.invoice_url ? (
                                        <a href={reg.invoice_url} target="_blank" className="text-blue-600 hover:underline text-xs flex items-center gap-1"><FileText size={12}/> Inv</a>
                                    ) : (
                                        <button 
                                            onClick={() => onAction('generateInvoice', { registration_id: reg.registration_id })}
                                            className="text-gray-400 hover:text-blue-600 text-xs border px-1 rounded"
                                        >
                                            + Inv
                                        </button>
                                    )}
                                    {reg.certificate_url ? (
                                        <a href={reg.certificate_url} target="_blank" className="text-yellow-600 hover:underline text-xs flex items-center gap-1"><Award size={12}/> Cert</a>
                                    ) : (
                                        reg.payment_status === 'paid' && (
                                            <button 
                                                onClick={() => onAction('cert', { registration_id: reg.registration_id })}
                                                className="text-gray-400 hover:text-yellow-600 text-xs border px-1 rounded"
                                            >
                                                + Cert
                                            </button>
                                        )
                                    )}
                                </td>
                                <td className="p-4">
                                    <button onClick={() => onAction('email', reg.registration_id)} className="text-indigo-600 hover:underline text-xs">Email</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

// **UPDATED**: AdminCertificates with Filters & Search
const AdminCertificates = ({ registrations, courses, onAction, refreshing }) => {
    // 1. State for filters
    const [filterCourse, setFilterCourse] = useState('all');
    const [filterStatus, setFilterStatus] = useState('all'); // all, issued, pending
    const [searchTerm, setSearchTerm] = useState('');

    // 2. Base list: Only paid registrations are eligible
    const eligibleRegs = registrations.filter(r => r.payment_status === 'paid');

    // 3. Filtering Logic
    const filteredRegs = eligibleRegs.filter(reg => {
        // Course Filter
        const matchCourse = filterCourse === 'all' || reg.course_id === filterCourse;
        
        // Status Filter (Issued vs Pending)
        const isIssued = !!reg.certificate_url;
        const matchStatus = filterStatus === 'all' 
            || (filterStatus === 'issued' && isIssued)
            || (filterStatus === 'pending' && !isIssued);

        // Search Filter
        const matchSearch = (reg.applicant_name && reg.applicant_name.toLowerCase().includes(searchTerm.toLowerCase())) 
            || (reg.registration_id && reg.registration_id.toLowerCase().includes(searchTerm.toLowerCase()));

        return matchCourse && matchStatus && matchSearch;
    });

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden animate-fade-in">
            {/* Toolbar Section */}
            <div className="p-4 border-b border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
                <h3 className="font-bold text-gray-800 whitespace-nowrap">ระบบใบประกาศนียบัตร</h3>
                
                <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
                    {/* Course Filter */}
                    <div className="relative">
                        <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16}/>
                        <select 
                            className="pl-9 pr-4 py-2 border rounded-lg text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full md:w-48 appearance-none"
                            value={filterCourse}
                            onChange={(e) => setFilterCourse(e.target.value)}
                        >
                            <option value="all">ทุกหลักสูตร</option>
                            {courses.map(c => (
                                <option key={c.course_id} value={c.course_id}>
                                    {c.course_title.length > 20 ? c.course_title.substring(0,20) + '...' : c.course_title}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Status Filter */}
                     <div className="relative">
                        <select 
                            className="px-4 py-2 border rounded-lg text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full md:w-40 appearance-none"
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                        >
                            <option value="all">สถานะทั้งหมด</option>
                            <option value="issued">ออกใบประกาศแล้ว</option>
                            <option value="pending">รอออกใบประกาศ</option>
                        </select>
                    </div>

                    {/* Search */}
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16}/>
                        <input 
                            type="text" 
                            placeholder="ค้นหาชื่อ..." 
                            className="pl-9 pr-4 py-2 border rounded-lg text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full md:w-48"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                     <button onClick={refreshing} className="p-2 text-gray-500 hover:text-indigo-600 border rounded hover:bg-gray-50"><RefreshCw size={16}/></button>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 text-gray-600 font-medium">
                        <tr>
                            <th className="p-4">Reg ID</th>
                            <th className="p-4">ผู้รับ</th>
                            <th className="p-4">หลักสูตร</th>
                            <th className="p-4">สถานะ</th>
                            <th className="p-4">จัดการ</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {filteredRegs.map((reg, i) => (
                            <tr key={i} className="hover:bg-gray-50">
                                <td className="p-4 font-mono text-xs">{reg.registration_id}</td>
                                <td className="p-4">{reg.applicant_name}</td>
                                <td className="p-4 text-gray-500 truncate max-w-[200px]">{reg.course_title}</td>
                                <td className="p-4">
                                    {reg.certificate_url ? 
                                        <span className="text-green-600 bg-green-50 px-2 py-1 rounded text-xs">ออกแล้ว</span> : 
                                        <span className="text-gray-400 bg-gray-100 px-2 py-1 rounded text-xs">รอออกใบประกาศ</span>
                                    }
                                </td>
                                <td className="p-4">
                                    {reg.certificate_url ? (
                                        <a href={reg.certificate_url} target="_blank" className="flex items-center gap-1 text-indigo-600 hover:underline">
                                            <ExternalLink size={14}/> เปิดดู
                                        </a>
                                    ) : (
                                        <button 
                                            onClick={() => onAction('cert', { registration_id: reg.registration_id })}
                                            className="flex items-center gap-1 text-white bg-indigo-600 hover:bg-indigo-700 px-3 py-1.5 rounded-lg text-xs"
                                        >
                                            <Award size={14}/> ออกใบประกาศ
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const AdminLoginModal = ({ isOpen, onClose, onLogin }) => {
    const [password, setPassword] = useState("");
    if (!isOpen) return null;
    const handleSubmit = (e) => { e.preventDefault(); onLogin(password); };
    return (
        <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4 animate-fade-in">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-sm p-6 relative">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"><X size={20} /></button>
                <div className="text-center mb-6">
                    <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-3 text-indigo-600"><Lock size={24} /></div>
                    <h3 className="text-xl font-bold text-gray-800">เข้าสู่ระบบผู้ดูแล</h3>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input type="password" className="w-full border border-gray-300 rounded-lg p-3 text-center text-lg" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••" autoFocus />
                    <button type="submit" className="w-full py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">เข้าสู่ระบบ</button>
                </form>
            </div>
        </div>
    );
};

const AdminCheckIn = ({ registrations, onAction, refreshing }) => {
    const [query, setQuery] = useState('');
    const [foundReg, setFoundReg] = useState(null);
    const [stats, setStats] = useState({ total: 0, checkedIn: 0 });

    useEffect(() => {
        const total = registrations.length;
        const checkedIn = registrations.filter(r => r.checkin_status === 'checked_in').length;
        setStats({ total, checkedIn });
    }, [registrations]);

    const handleSearch = (e) => {
        e.preventDefault();
        const found = registrations.find(r => 
            r.registration_id.toLowerCase() === query.toLowerCase() ||
            r.applicant_name.toLowerCase().includes(query.toLowerCase())
        );
        if (found) setFoundReg(found);
        else alert('ไม่พบข้อมูลการลงทะเบียน');
    };

    const updateStatus = (status) => {
        if(foundReg) {
            onAction('updatePaymentStatus', { registration_id: foundReg.registration_id, checkin_status: status });
            setFoundReg(prev => ({ ...prev, checkin_status: status }));
        }
    };

    return (
        <div className="animate-fade-in max-w-lg mx-auto bg-white min-h-[calc(100vh-100px)] rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
            <div className="bg-indigo-600 text-white p-6 rounded-b-3xl shadow-md z-10 relative">
                <div className="flex justify-between items-start mb-4">
                    <h2 className="text-2xl font-bold flex items-center gap-2"><Scan className="w-6 h-6"/> Check-in</h2>
                    <button onClick={refreshing} className="p-2 bg-white/20 rounded-full hover:bg-white/30"><RefreshCw size={16}/></button>
                </div>
                <div className="flex gap-4">
                    <div className="flex-1 bg-white/10 rounded-xl p-3 backdrop-blur-sm"><span className="text-indigo-100 text-xs font-bold">มาแล้ว</span><div className="text-3xl font-bold mt-1">{stats.checkedIn}</div></div>
                    <div className="flex-1 bg-white/10 rounded-xl p-3 backdrop-blur-sm"><span className="text-indigo-100 text-xs font-bold">ทั้งหมด</span><div className="text-3xl font-bold mt-1 text-white/70">{stats.total}</div></div>
                </div>
            </div>
            <div className="p-6 flex-1 flex flex-col gap-6">
                {!foundReg ? (
                    <form onSubmit={handleSearch} className="flex gap-2">
                        <input type="text" placeholder="พิมพ์ชื่อ หรือ Reg ID..." className="flex-1 border rounded-xl px-4 py-3" value={query} onChange={e => setQuery(e.target.value)} />
                        <button type="submit" className="bg-gray-800 text-white p-3 rounded-xl"><Search size={20}/></button>
                    </form>
                ) : (
                    <div className="flex-1 flex flex-col animate-fade-in">
                        <div className="bg-white border border-gray-200 shadow-xl rounded-2xl p-6 relative overflow-hidden">
                            <button onClick={() => { setFoundReg(null); setQuery(''); }} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"><X size={24}/></button>
                            <h3 className="text-xl font-bold text-gray-900">{foundReg.applicant_name}</h3>
                            <p className="text-gray-500 text-sm font-mono mt-1">{foundReg.registration_id}</p>
                            <div className="grid grid-cols-2 gap-4 mt-auto pt-4">
                                <button onClick={() => updateStatus('no_show')} className="py-4 bg-red-50 text-red-600 hover:bg-red-100 rounded-xl flex flex-col items-center"><UserX size={24}/> ไม่มา</button>
                                <button onClick={() => updateStatus('checked_in')} className="py-4 bg-green-50 text-green-600 hover:bg-green-100 rounded-xl flex flex-col items-center"><UserCheck size={24}/> ยืนยัน</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

const AdminPayments = ({ registrations, onAction, refreshing }) => {
    const [filter, setFilter] = useState('pending');
    const filteredRegs = registrations.filter(r => filter === 'all' ? true : r.payment_status === filter);
    
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden animate-fade-in">
            <div className="p-4 border-b border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
                <h3 className="font-bold text-gray-800">ตรวจสอบการชำระเงิน</h3>
                <div className="flex bg-gray-100 p-1 rounded-lg">
                    {['pending', 'paid', 'rejected'].map(s => (
                        <button key={s} onClick={() => setFilter(s)} className={`px-3 py-1 text-xs font-medium rounded-md ${filter===s?'bg-white shadow-sm text-indigo-600':'text-gray-500'}`}>{s}</button>
                    ))}
                </div>
                <button onClick={refreshing}><RefreshCw size={18}/></button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 text-gray-600 font-medium"><tr><th className="p-4">Reg ID</th><th className="p-4">ยอดเงิน</th><th className="p-4">หลักฐาน</th><th className="p-4">Action</th></tr></thead>
                    <tbody>
                        {filteredRegs.map((reg, i) => (
                            <tr key={i} className="hover:bg-gray-50">
                                <td className="p-4">{reg.registration_id}<br/><span className="text-xs text-gray-500">{reg.applicant_name}</span></td>
                                <td className="p-4 font-bold">{formatCurrency(reg.amount)}</td>
                                <td className="p-4">{reg.proof_url ? <a href={reg.proof_url} target="_blank" className="text-indigo-600">ดูสลิป</a> : '-'}</td>
                                <td className="p-4 flex gap-2">
                                    <button onClick={() => onAction('updatePaymentStatus', { registration_id: reg.registration_id, payment_status: 'paid' })} className="text-green-600 bg-green-50 p-1 rounded">✔</button>
                                    <button onClick={() => onAction('updatePaymentStatus', { registration_id: reg.registration_id, payment_status: 'rejected' })} className="text-red-600 bg-red-50 p-1 rounded">✖</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const AdminDashboard = ({ data }) => {
    if (!data) return <div className="p-8 text-center">Loading...</div>;
    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 animate-fade-in">
            <div className="bg-white p-4 rounded-xl shadow-sm border"><p className="text-sm text-gray-500">ผู้สมัครทั้งหมด</p><p className="text-2xl font-bold">{data.total_registrations}</p></div>
            <div className="bg-white p-4 rounded-xl shadow-sm border"><p className="text-sm text-gray-500">รายรับรวม</p><p className="text-2xl font-bold text-green-600">{formatCurrency(data.revenue)}</p></div>
            <div className="bg-white p-4 rounded-xl shadow-sm border"><p className="text-sm text-gray-500">ชำระแล้ว</p><p className="text-2xl font-bold text-indigo-600">{data.status_breakdown?.paid || 0}</p></div>
            <div className="bg-white p-4 rounded-xl shadow-sm border"><p className="text-sm text-gray-500">รอตรวจสอบ</p><p className="text-2xl font-bold text-orange-500">{data.status_breakdown?.pending || 0}</p></div>
        </div>
    );
};

// **Restored Components for Wizard**
const StepIndicator = ({ currentStep }) => {
  const steps = [
    { id: 1, title: 'เลือกหลักสูตร' },
    { id: 2, title: 'ข้อมูลผู้สมัคร' },
    { id: 3, title: 'การชำระเงิน' },
    { id: 4, title: 'ยืนยัน' }
  ];

  return (
    <div className="w-full py-6">
      <div className="flex items-center justify-center">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center">
            <div className={`flex flex-col items-center relative z-10`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
                currentStep >= step.id ? 'bg-indigo-600 text-white shadow-lg scale-110' : 'bg-gray-200 text-gray-500'
              }`}>
                {currentStep > step.id ? <CheckCircle size={20} /> : step.id}
              </div>
              <span className={`text-xs mt-2 absolute top-12 w-32 text-center font-medium ${
                currentStep >= step.id ? 'text-indigo-600' : 'text-gray-400'
              }`}>
                {step.title}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div className={`w-12 sm:w-24 h-1 mx-2 transition-all duration-500 ${
                currentStep > step.id ? 'bg-indigo-600' : 'bg-gray-200'
              }`} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const CourseCard = ({ course, onSelect }) => {
  const isFull = course.seats_left <= 0;
  const percent = ((course.seats_total - course.seats_left) / course.seats_total) * 100;

  return (
    <div className={`bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col ${isFull ? 'opacity-70 grayscale-[0.5]' : ''}`}>
      <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600 p-4 relative">
        <span className="absolute top-3 right-3 bg-white/20 backdrop-blur-md text-white text-xs px-2 py-1 rounded-full border border-white/30">
          {course.category}
        </span>
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <span className={`text-xs px-2 py-0.5 rounded border ${
            course.format === 'Online' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-blue-50 text-blue-700 border-blue-200'
          }`}>
            {course.format}
          </span>
          <span className="text-indigo-600 font-bold">{formatCurrency(course.price)}</span>
        </div>
        <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">{course.course_title}</h3>
        <p className="text-sm text-gray-500 mb-4 line-clamp-2 flex-1">{course.description}</p>
        
        <div className="space-y-2 text-sm text-gray-600 mb-4">
          <div className="flex items-center gap-2"><Calendar size={14}/> {formatDate(course.start_date)} - {formatDate(course.end_date)}</div>
          <div className="flex items-center gap-2"><Clock size={14}/> {course.hours} ชั่วโมง</div>
          <div className="flex items-center gap-2"><MapPin size={14}/> {course.location}</div>
        </div>

        <div className="mt-auto">
          <div className="flex justify-between text-xs mb-1">
            <span>ที่นั่งคงเหลือ</span>
            <span className={course.seats_left < 5 ? 'text-red-500 font-bold' : 'text-gray-600'}>
              {course.seats_left} / {course.seats_total}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-1.5 mb-4">
            <div className="bg-indigo-600 h-1.5 rounded-full" style={{ width: `${percent}%` }}></div>
          </div>
          <button 
            onClick={() => !isFull && onSelect(course)}
            disabled={isFull}
            className={`w-full py-2.5 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ${
              isFull 
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                : 'bg-indigo-600 hover:bg-indigo-700 text-white'
            }`}
          >
            {isFull ? 'ที่นั่งเต็ม' : <>สมัครอบรม <ChevronRight size={16} /></>}
          </button>
        </div>
      </div>
    </div>
  );
};

const InputField = ({ label, name, value, onChange, error, type = "text", placeholder, required = true }) => (
  <div className="mb-4">
    <label className="block text-sm font-medium text-gray-700 mb-1">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <input
      type={type}
      name={name}
      value={value || ''}
      onChange={(e) => onChange(name, e.target.value)}
      placeholder={placeholder}
      className={`w-full p-2.5 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors ${
        error ? 'border-red-500 bg-red-50' : 'border-gray-300'
      }`}
    />
    {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
  </div>
);

const ApplicantForm = ({ data, onChange, onSubmit, onBack }) => {
  const [errors, setErrors] = useState({});

  const validate = () => {
    let tempErrors = {};
    if (!data.prefix) tempErrors.prefix = "กรุณาเลือกคำนำหน้า";
    if (!data.full_name) tempErrors.full_name = "กรุณากรอกชื่อ-นามสกุล";
    if (!data.citizen_id || data.citizen_id.length !== 13) tempErrors.citizen_id = "กรุณากรอกเลขบัตรฯ 13 หลัก";
    if (!data.email || !/\S+@\S+\.\S+/.test(data.email)) tempErrors.email = "อีเมลไม่ถูกต้อง";
    if (!data.phone) tempErrors.phone = "กรุณากรอกเบอร์โทรศัพท์";
    if (!data.consent) tempErrors.consent = "กรุณายอมรับเงื่อนไขก่อนดำเนินการต่อ";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) onSubmit();
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-gray-100 animate-fade-in">
      <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <Users className="text-indigo-600" /> ข้อมูลผู้สมัคร
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">คำนำหน้า <span className="text-red-500">*</span></label>
            <select 
                value={data.prefix || ''}
                onChange={(e) => onChange('prefix', e.target.value)}
                className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            >
                <option value="">เลือกคำนำหน้า</option>
                <option value="นาย">นาย</option>
                <option value="นาง">นาง</option>
                <option value="นางสาว">นางสาว</option>
                <option value="ดร.">ดร.</option>
            </select>
            {errors.prefix && <p className="text-red-500 text-xs mt-1">{errors.prefix}</p>}
        </div>
        
        <InputField 
            label="ชื่อ-นามสกุล" 
            name="full_name" 
            value={data.full_name} 
            onChange={onChange} 
            error={errors.full_name}
            placeholder="ภาษาไทย" 
        />
        <InputField 
            label="เลขบัตรประชาชน" 
            name="citizen_id" 
            value={data.citizen_id} 
            onChange={onChange} 
            error={errors.citizen_id}
            placeholder="13 หลัก" 
        />
        <InputField 
            label="เบอร์โทรศัพท์" 
            name="phone" 
            value={data.phone} 
            onChange={onChange} 
            error={errors.phone}
            placeholder="08x-xxx-xxxx" 
        />
        <InputField 
            label="อีเมล" 
            name="email" 
            type="email" 
            value={data.email} 
            onChange={onChange} 
            error={errors.email}
            placeholder="example@email.com" 
        />
        <InputField 
            label="ตำแหน่ง" 
            name="position" 
            value={data.position} 
            onChange={onChange} 
            required={false}
            placeholder="ระบุตำแหน่ง" 
        />
      </div>
      <div className="mb-6">
        <InputField 
            label="หน่วยงาน/สังกัด" 
            name="organization" 
            value={data.organization} 
            onChange={onChange} 
            required={false}
            placeholder="มหาวิทยาลัย/บริษัท" 
        />
      </div>

      <div className="mt-6 mb-8 p-6 bg-blue-50 border border-blue-200 rounded-xl text-sm text-gray-700">
        <h3 className="font-bold text-blue-900 mb-3 flex items-center gap-2 text-lg">
            <ShieldCheck size={20} className="text-blue-700" /> ยินยอมให้เผยแพร่ข้อมูล
        </h3>
        <div className="space-y-3 mb-5 pl-1 leading-relaxed">
            <p>ข้าพเจ้า ยินยอมให้บริษัทนำข้อมูลการติดต่อที่ให้ไว้ในการลงทะเบียนครั้งนี้ไปใช้ เพื่อติดต่อผ่านทางโทรศัพท์ ข้อความ (SMS) หรือไปรษณีย์ หรือผ่านช่องทางใด ๆ โดยเฉพาะอย่างยิ่งการส่งผ่านทางอีเมล เพื่อวัตถุประสงค์ ดังนี้</p>
            <ul className="list-disc list-outside ml-5 space-y-1">
                <li>เพื่อการส่งข้อมูลข่าวสาร การประชาสัมพันธ์ จัดทำการตลาด รวมถึงการจัดส่งโฆษณากิจกรรม และโปรโมชั่นต่าง ๆ ที่เกี่ยวข้องกับการให้บริการตามที่จำเป็น เพื่อเพิ่มประสิทธิภาพในการให้บริการแก่ผู้ลงทะเบียนมากยิ่งขึ้น</li>
                <li>เพื่อสอบถาม สำรวจความคิดเห็น และประเมินความพึงพอใจในการพัฒนาบริการ</li>
            </ul>
            <p className="text-xs text-gray-500 mt-3 pt-3 border-t border-blue-200/50">
                ทั้งนี้ ท่านสามารถดูข้อมูลเพื่อเติมเกี่ยวกับการเก็บข้อมูลส่วนบุคคลของบริษัทได้ทุกเมื่อที่ <strong>Privacy Notice</strong> และกรณีที่ท่านต้องการถอนความยินยอมหรือใช้สิทธิในฐานะที่ท่านเป็นเจ้าของข้อมูลส่วนบุคคลได้ที่อีเมล <a href="mailto:dpoarg@ar.co.th" className="text-blue-600 hover:underline font-medium">dpoarg@ar.co.th</a>
            </p>
        </div>
        <label className="flex items-start gap-3 cursor-pointer p-3 hover:bg-blue-100/50 rounded-lg transition-colors border border-transparent hover:border-blue-200">
            <div className="relative flex items-center">
                <input 
                    type="checkbox" 
                    className="w-5 h-5 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500 cursor-pointer"
                    checked={data.consent === true}
                    onChange={(e) => onChange('consent', e.target.checked)}
                />
            </div>
            <span className="font-bold text-gray-900 pt-0.5">ข้าพเจ้าได้อ่านและยอมรับเงื่อนไขการให้ข้อมูลส่วนบุคคล</span>
        </label>
        {errors.consent && <div className="text-red-500 text-sm mt-2 ml-2 flex items-center gap-1"><AlertCircle size={14}/> {errors.consent}</div>}
      </div>

      <div className="flex justify-between pt-4 border-t border-gray-100">
        <button onClick={onBack} className="px-6 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">ย้อนกลับ</button>
        <button onClick={handleNext} className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-sm transition-colors">ถัดไป</button>
      </div>
    </div>
  );
};

const PaymentSelect = ({ data, onChange, onSubmit, onBack }) => {
    const [errors, setErrors] = useState({});

    const methods = [
        { id: 'transfer', label: 'โอนเงินผ่านธนาคาร', icon: <FileText/>, desc: 'แนบสลิปหลังสมัคร' },
        { id: 'credit', label: 'บัตรเครดิต', icon: <CreditCard/>, desc: 'ชำระออนไลน์ทันที (Simulation)' },
        { id: 'invoice', label: 'ขอใบแจ้งหนี้', icon: <FileText/>, desc: 'สำหรับเบิกหน่วยงาน' },
    ];

    const validate = () => {
        let tempErrors = {};
        if (!data.payment_method) return false;

        if (data.payment_method === 'transfer') {
            if (!data.reference_no) tempErrors.reference_no = "กรุณากรอกเลขอ้างอิง/เวลาโอน";
            if (!data.proof_url) tempErrors.proof_url = "กรุณาระบุลิงก์หลักฐาน";
        }
        
        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const handleNext = () => {
        if (validate()) onSubmit();
    };

    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-gray-100 animate-fade-in">
            <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <CreditCard className="text-indigo-600" /> เลือกวิธีชำระเงิน
            </h2>

            <div className="space-y-3 mb-6">
                {methods.map(m => (
                    <div 
                        key={m.id}
                        onClick={() => onChange('payment_method', m.id)}
                        className={`p-4 rounded-xl border-2 cursor-pointer flex items-center gap-4 transition-all ${
                            data.payment_method === m.id 
                            ? 'border-indigo-600 bg-indigo-50' 
                            : 'border-gray-200 hover:border-indigo-300'
                        }`}
                    >
                        <div className={`p-2 rounded-full ${data.payment_method === m.id ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-500'}`}>
                            {m.icon}
                        </div>
                        <div className="flex-1">
                            <h3 className="font-bold text-gray-800">{m.label}</h3>
                            <p className="text-sm text-gray-500">{m.desc}</p>
                        </div>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${data.payment_method === m.id ? 'border-indigo-600' : 'border-gray-300'}`}>
                            {data.payment_method === m.id && <div className="w-2.5 h-2.5 rounded-full bg-indigo-600" />}
                        </div>
                    </div>
                ))}
            </div>

            {data.payment_method && (
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 mb-6 animate-fade-in">
                    <h3 className="font-bold text-gray-700 mb-4 border-b pb-2">รายละเอียดการชำระเงิน</h3>
                    
                    {data.payment_method === 'transfer' && (
                        <div className="bg-white p-4 rounded-lg border border-indigo-100 shadow-sm mb-6 flex flex-col sm:flex-row items-center gap-4">
                            <div className="w-20 h-20 bg-white rounded-xl flex items-center justify-center border border-gray-100 shadow-sm shrink-0 p-2 overflow-hidden">
                                <img 
                                    src="https://drive.google.com/uc?export=view&id=1wH7dqsZNIr6U42A4alPon7zvZyYHCmZ5" 
                                    alt="Bangkok Bank Logo" 
                                    className="w-full h-full object-contain"
                                />
                            </div>
                            <div className="text-center sm:text-left">
                                <p className="text-sm text-gray-500">ธนาคารกรุงเทพ (Bangkok Bank)</p>
                                <p className="text-xl font-bold text-[#1e4598] my-1 font-mono">634-7-044874</p>
                                <p className="text-sm text-gray-700 font-medium">ชื่อบัญชี: นายเสรี ชะนะ</p>
                            </div>
                        </div>
                    )}

                    <div className="space-y-4">
                        <InputField 
                            label="เลขอ้างอิง / เวลาโอน" 
                            name="reference_no" 
                            value={data.reference_no} 
                            onChange={onChange}
                            error={errors.reference_no}
                            placeholder={data.payment_method === 'transfer' ? 'เช่น 14:30 หรือ REF12345' : 'ระบุหมายเลขเอกสาร (ถ้ามี)'}
                            required={data.payment_method === 'transfer'}
                        />
                        
                        <InputField 
                            label="ลิงก์หลักฐานการชำระเงิน (URL)" 
                            name="proof_url" 
                            value={data.proof_url} 
                            onChange={onChange}
                            error={errors.proof_url}
                            placeholder="https://drive.google.com/..."
                            required={data.payment_method === 'transfer'}
                        />
                        <p className="text-xs text-gray-500 -mt-2">
                            * กรุณาอัปโหลดรูปภาพสลิปไว้ที่ Cloud Storage (เช่น Google Drive, Dropbox) แล้วนำลิงก์มาวาง
                        </p>
                    </div>
                </div>
            )}

            <div className="flex justify-between pt-4 border-t border-gray-100">
                <button onClick={onBack} className="px-6 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">ย้อนกลับ</button>
                <button 
                    onClick={handleNext} 
                    disabled={!data.payment_method}
                    className={`px-6 py-2 rounded-lg shadow-sm transition-colors ${
                        data.payment_method ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                >
                    ตรวจสอบข้อมูล
                </button>
            </div>
        </div>
    );
};

const SummaryStep = ({ course, applicant, payment, onSubmit, onBack, isLoading }) => {
    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-gray-100 animate-fade-in">
            <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <FileText className="text-indigo-600" /> สรุปและยืนยัน
            </h2>

            <div className="bg-gray-50 p-4 rounded-lg mb-6 border border-gray-200">
                <h3 className="font-bold text-gray-800 mb-2">{course.course_title}</h3>
                <div className="text-sm text-gray-600 space-y-1">
                    <p>วันที่: {formatDate(course.start_date)} - {formatDate(course.end_date)}</p>
                    <p>สถานที่: {course.location}</p>
                    <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-200">
                        <span className="font-medium">ค่าลงทะเบียน</span>
                        <span className="text-lg font-bold text-indigo-600">{formatCurrency(course.price)}</span>
                    </div>
                </div>
            </div>

            <div className="space-y-4 mb-8">
                <h4 className="font-medium text-gray-700 border-b pb-2">ข้อมูลผู้สมัคร</h4>
                <div className="grid grid-cols-2 gap-y-2 text-sm">
                    <span className="text-gray-500">ชื่อ-นามสกุล</span>
                    <span className="text-gray-800 font-medium text-right">{applicant.prefix}{applicant.full_name}</span>
                    <span className="text-gray-500">อีเมล</span>
                    <span className="text-gray-800 font-medium text-right">{applicant.email}</span>
                    <span className="text-gray-500">เบอร์โทรศัพท์</span>
                    <span className="text-gray-800 font-medium text-right">{applicant.phone}</span>
                    <span className="text-gray-500">วิธีการชำระเงิน</span>
                    <span className="text-gray-800 font-medium text-right capitalize">{payment}</span>
                    
                    {applicant.reference_no && (
                        <>
                            <span className="text-gray-500">Ref / เวลาโอน</span>
                            <span className="text-gray-800 font-medium text-right">{applicant.reference_no}</span>
                        </>
                    )}
                    {applicant.proof_url && (
                        <>
                            <span className="text-gray-500">หลักฐาน</span>
                            <a href={applicant.proof_url} target="_blank" rel="noreferrer" className="text-indigo-600 font-medium text-right flex items-center justify-end gap-1 hover:underline">
                                ดูหลักฐาน <ExternalLink size={12}/>
                            </a>
                        </>
                    )}
                </div>
            </div>

            <div className="flex justify-between pt-4 border-t border-gray-100">
                <button onClick={onBack} disabled={isLoading} className="px-6 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">ย้อนกลับ</button>
                <button 
                    onClick={onSubmit} 
                    disabled={isLoading}
                    className="px-8 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 shadow-md transition-colors flex items-center gap-2"
                >
                    {isLoading ? 'กำลังบันทึก...' : 'ยืนยันการสมัคร'}
                </button>
            </div>
        </div>
    );
};

// --- Main App Component ---
export default function App() {
  const [view, setView] = useState('home'); 
  const [adminTab, setAdminTab] = useState('dashboard');
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [step, setStep] = useState(1);
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [formData, setFormData] = useState({});
  const [regResult, setRegResult] = useState(null);
  const [dashboardStats, setDashboardStats] = useState(null);
  const [registrations, setRegistrations] = useState([]);

  useEffect(() => { fetchCourses(); }, []);
  const showToast = (msg, type = 'success') => { setToast({ msg, type }); setTimeout(() => setToast(null), 3000); };
  const fetchCourses = async () => { setIsLoading(true); const res = await apiCall('listCourses'); if(res.success) setCourses(res.data); setIsLoading(false); };

  const handleRegister = async () => {
    setIsLoading(true);
    const res = await apiCall('register', { course_id: selectedCourse.course_id, ...formData });
    setIsLoading(false);
    if (res.success) { setRegResult(res.data); setView('success'); } 
    else { showToast('การสมัครล้มเหลว', 'error'); }
  };

  const loadDashboard = async () => {
    setIsLoading(true);
    const stats = await apiCall('getDashboardStats');
    if(stats.success) setDashboardStats(stats.data);
    const regs = await apiCall('adminListRegistrations');
    if(regs.success) setRegistrations(regs.data);
    setIsLoading(false);
  };

  useEffect(() => { if(view === 'admin' && isAdminLoggedIn) loadDashboard(); }, [view, adminTab, isAdminLoggedIn]);

  const handleAdminAction = async (type, payload) => {
      if (type === 'saveCourse') {
          const res = await apiCall('saveCourse', payload);
          if(res.success) { showToast('บันทึกเรียบร้อย'); fetchCourses(); }
      } else if (type === 'generateInvoice') {
          showToast('กำลังสร้างใบแจ้งหนี้...');
          const res = await apiCall('generateInvoice', payload);
          if(res.success) { 
              showToast('สร้างใบแจ้งหนี้สำเร็จ'); 
              setRegistrations(prev => prev.map(r => r.registration_id === payload.registration_id ? { ...r, invoice_url: res.data.invoice_url, invoice_no: res.data.invoice_no } : r));
          }
      } else if (type === 'updatePaymentStatus') {
          const res = await apiCall('updatePaymentStatus', payload);
          if(res.success) {
             showToast('อัปเดตสถานะเรียบร้อย');
             loadDashboard(); 
          }
      } else {
          const res = await apiCall(type === 'email' ? 'sendConfirmationEmail' : type === 'cert' ? 'generateCertificate' : type, payload);
          if (res.success) showToast('ทำรายการสำเร็จ');
      }
  };

  const handleNavigate = (target) => {
      setView(target);
      if(target === 'wizard') { setStep(1); setFormData({}); }
  };

  const handleLoginSubmit = (pwd) => {
      if(pwd === ADMIN_PASSWORD) { setIsAdminLoggedIn(true); setShowLoginModal(false); setView('admin'); }
      else showToast('รหัสผ่านผิด', 'error');
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Kanit:wght@300;400;500;600;700&display=swap'); .font-sans { font-family: 'Kanit', sans-serif; } .animate-fade-in { animation: fadeIn 0.4s ease-out; } @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }`}</style>
      
      <header className="bg-white/90 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNavigate('home')}>
                <div className="bg-indigo-600 text-white p-1.5 rounded-lg"><BookOpen size={20} /></div>
                <span className="font-bold text-xl text-indigo-900">UniCourse<span className="text-indigo-600">Reg</span></span>
            </div>
            <div className="flex gap-4">
                {view !== 'home' && <button onClick={() => handleNavigate('home')} className="text-sm font-medium text-gray-500 hover:text-indigo-600 hidden sm:block">หน้าแรก</button>}
                <button onClick={() => view === 'admin' ? setView('home') : isAdminLoggedIn ? setView('admin') : setShowLoginModal(true)} className="text-sm font-medium text-gray-500 hover:text-indigo-600 flex items-center gap-1">
                    {view === 'admin' ? <><X size={16}/> ปิดระบบ</> : 'ผู้ดูแลระบบ'}
                </button>
            </div>
        </div>
      </header>

      <main className={view === 'home' ? '' : "max-w-6xl mx-auto px-4 mt-8 pb-12"}>
        {toast && <div className={`fixed top-20 right-4 z-50 px-4 py-3 rounded-lg shadow-lg text-white ${toast.type==='error'?'bg-red-500':'bg-green-600'}`}>{toast.msg}</div>}
        
        <AdminLoginModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} onLogin={handleLoginSubmit} />

        {view === 'home' && <LandingPage onNavigate={handleNavigate} courses={courses} />}
        
        {view === 'status' && <UserStatusPage onBack={() => setView('home')} />}

        {view === 'wizard' && (
            <>
                <StepIndicator currentStep={step} />
                {step === 1 && <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">{courses.map(c => <CourseCard key={c.course_id} course={c} onSelect={x => { setSelectedCourse(x); setStep(2); }} />)}</div>}
                {step === 2 && <ApplicantForm data={formData} onChange={(k,v) => setFormData({...formData, [k]:v})} onSubmit={() => setStep(3)} onBack={() => setStep(1)} />}
                {step === 3 && <PaymentSelect data={formData} onChange={(k,v) => setFormData({...formData, [k]:v})} onSubmit={() => setStep(4)} onBack={() => setStep(2)} />}
                {step === 4 && <SummaryStep course={selectedCourse} applicant={formData} payment={formData.payment_method} isLoading={isLoading} onSubmit={handleRegister} onBack={() => setStep(3)} />}
            </>
        )}

        {view === 'success' && regResult && (
            <div className="max-w-lg mx-auto bg-white p-10 rounded-2xl shadow-lg text-center animate-fade-in mt-10">
                <CheckCircle size={60} className="text-green-500 mx-auto mb-4"/>
                <h2 className="text-2xl font-bold mb-2">ลงทะเบียนสำเร็จ</h2>
                <p className="text-gray-500 mb-6">Reg ID: <span className="font-mono font-bold text-indigo-600">{regResult.registration_id}</span></p>
                <div className="flex justify-center mb-6"><img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${regResult.registration_id}`} alt="QR" className="border p-2 rounded"/></div>
                <button onClick={() => handleNavigate('home')} className="w-full py-3 bg-indigo-600 text-white rounded-lg">กลับสู่หน้าหลัก</button>
            </div>
        )}

        {view === 'admin' && isAdminLoggedIn && (
            <div className="flex flex-col md:flex-row gap-6 animate-fade-in">
                <div className="w-full md:w-64 flex-shrink-0">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-2 space-y-1">
                        {[
                            { id: 'dashboard', label: 'ภาพรวม', icon: <BarChart2 size={18}/> },
                            { id: 'checkin', label: 'Check-in', icon: <Scan size={18}/> },
                            { id: 'registrations', label: 'รายการลงทะเบียน', icon: <Users size={18}/> },
                            { id: 'courses', label: 'จัดการหลักสูตร', icon: <BookOpen size={18}/> },
                            { id: 'payments', label: 'ตรวจสอบยอดเงิน', icon: <CreditCard size={18}/> },
                            { id: 'certs', label: 'ใบประกาศนียบัตร', icon: <Award size={18}/> },
                        ].map(m => (
                            <button key={m.id} onClick={() => setAdminTab(m.id)} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium ${adminTab===m.id?'bg-indigo-50 text-indigo-700':'text-gray-600 hover:bg-gray-50'}`}>{m.icon} {m.label}</button>
                        ))}
                    </div>
                </div>
                <div className="flex-1">
                    {adminTab === 'dashboard' && <AdminDashboard data={dashboardStats} />}
                    {adminTab === 'checkin' && <AdminCheckIn registrations={registrations} onAction={handleAdminAction} refreshing={loadDashboard} />}
                    {adminTab === 'registrations' && <AdminRegistrations registrations={registrations} courses={courses} onAction={handleAdminAction} refreshing={loadDashboard} />}
                    {adminTab === 'courses' && <AdminCourses courses={courses} onAction={handleAdminAction} refreshing={fetchCourses} />}
                    {adminTab === 'payments' && <AdminPayments registrations={registrations} onAction={handleAdminAction} refreshing={loadDashboard} />}
                    {adminTab === 'certs' && <AdminCertificates registrations={registrations} courses={courses} onAction={handleAdminAction} refreshing={loadDashboard} />}
                </div>
            </div>
        )}
      </main>
    </div>
  );
}