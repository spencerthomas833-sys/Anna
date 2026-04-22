import React from 'react';
import { 
  HelpCircle, 
  Calendar, 
  Tag, 
  BookOpen, 
  Trophy, 
  Target,
  ArrowRight,
  ChevronRight
} from 'lucide-react';
import { FAQ, Announcement, Suggestion } from '../types';
import { motion } from 'motion/react';

export const FAQPage: React.FC = () => {
  const faqs: FAQ[] = [
    { question: "How do I reset my school portal password?", answer: "Visit the IT Helpdesk website or click on 'Forgot Password' on the login page of the school portal." },
    { question: "Where is the lost and found located?", answer: "The main Lost and Found station is located in the Administration Building, Room 102." },
    { question: "What are the library opening hours?", answer: "The library is open from 8:00 AM to 6:00 PM on weekdays and 9:00 AM to 1:00 PM on Saturdays." },
    { question: "How can I join a school club?", answer: "Club registration happens during the first two weeks of each semester. You can find the list of clubs in the Student Services section of our app." },
    { question: "What is the procedure for sick leave?", answer: "Parents must submit a leaf application through the school app or provide a written note on the day the student returns." },
  ];

  return (
    <div className="max-w-3xl mx-auto py-12 px-6">
      <header className="mb-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Frequently Asked Questions</h1>
        <p className="text-gray-500">Quick answers to common school-related queries.</p>
      </header>

      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            key={idx} 
            className="group p-6 bg-white border border-gray-100 rounded-2xl hover:border-brand-200 transition-all shadow-sm"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-2 flex items-center gap-2">
              <HelpCircle className="text-brand-500 w-5 h-5 shrink-0" />
              {faq.question}
            </h3>
            <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export const AnnouncementsPage: React.FC = () => {
  const announcements: Announcement[] = [
    { id: '1', title: "Annual Science Fair 2026", content: "Join us for the annual science fair. Registration is now open for all grades. Deadline: May 15th.", date: "2026-04-20", priority: 'high' },
    { id: '2', title: "New Library Resources", content: "We've added 500+ new digital books to our library system. Check them out on the student portal.", date: "2026-04-18", priority: 'medium' },
    { id: '3', title: "Basketball Finals This Friday", content: "Come support our school team this Friday at the indoor stadium. Kickoff at 4:30 PM.", date: "2026-04-15", priority: 'low' },
    { id: '4', title: "Summer Internship Program", content: "Applications for the summer student internship program are now being accepted for Grade 11 students.", date: "2026-04-12", priority: 'medium' },
  ];

  return (
    <div className="max-w-3xl mx-auto py-12 px-6">
      <header className="mb-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">School Announcements</h1>
        <p className="text-gray-500">Stay updated with the latest news and events.</p>
      </header>

      <div className="space-y-6">
        {announcements.map((item, idx) => (
          <div 
            key={item.id} 
            className="relative overflow-hidden p-6 bg-white border border-gray-100 rounded-2xl hover:shadow-md transition-all"
          >
            {item.priority === 'high' && (
              <div className="absolute top-0 left-0 w-1 h-full bg-red-500" />
            )}
            <div className="flex justify-between items-start mb-4">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                <Calendar className="w-3 h-3" />
                {item.date}
              </span>
              {item.priority === 'high' && (
                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-red-50 text-red-600 border border-red-100">
                  Urgent
                </span>
              )}
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
            <p className="text-gray-600 mb-4">{item.content}</p>
            <button className="text-brand-600 font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
              Read more <ArrowRight size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export const SuggestionsPage: React.FC = () => {
  const suggestions: Suggestion[] = [
    { id: '1', title: "Master Calculus", description: "Based on your recent math queries, you might find this advanced integration workshop useful.", subject: "Mathematics" },
    { id: '2', title: "Essay Structure", description: "Improve your descriptive writing with our latest AI-generated feedback modules.", subject: "English" },
    { id: '3', title: "Exam Prep Strategy", description: "Students with similar goals found these 5 study techniques highly effective for finals.", subject: "Study Skills" },
    { id: '4', title: "Lab Report Drafting", description: "A few tips on how to structure your biology lab reports for maximum marks.", subject: "Science" },
  ];

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <div className="bg-brand-600 rounded-3xl p-8 mb-12 text-white shadow-xl shadow-brand-500/20 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold font-display mb-2">Personalized Learning</h1>
          <p className="opacity-90 max-w-md">AI-driven suggestions tailored to your academic progress and interests.</p>
        </div>
        <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/30 text-sm">
          <Trophy className="w-4 h-4" />
          <span>Keep it up, you're doing great!</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {suggestions.map((s, idx) => (
          <motion.div 
            whileHover={{ y: -5 }}
            key={s.id} 
            className="p-6 bg-white border border-gray-100 rounded-2xl flex flex-col hover:border-brand-300 hover:shadow-lg transition-all"
          >
            <div className="w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center text-brand-600 mb-4">
              {idx % 2 === 0 ? <BookOpen size={24} /> : <Target size={24} />}
            </div>
            <div className="mb-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-brand-500 bg-brand-50 px-2 py-0.5 rounded">
                {s.subject}
              </span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{s.title}</h3>
            <p className="text-gray-600 mb-6 flex-1">{s.description}</p>
            <button className="w-full py-3 bg-gray-50 text-gray-700 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-brand-600 hover:text-white transition-all group">
              Start Module <ChevronRight size={18} className="group-hover:translate-x-0.5 transition-transform" />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
