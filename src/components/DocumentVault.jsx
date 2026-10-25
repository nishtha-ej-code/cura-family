import React, { useState } from 'react';
import { 
  FolderArchive, 
  Search, 
  UploadCloud, 
  Eye, 
  Download, 
  Share2, 
  FileText, 
  ShieldCheck, 
  Calendar, 
  Stethoscope, 
  Hospital, 
  Check, 
  Sparkles,
  Filter
} from 'lucide-react';
import { SPECIALTY_CATEGORIES } from '../data/initialData';
import { formatIndianDate } from '../utils/helpers';

export default function DocumentVault({ 
  documents = [], 
  onViewDocument, 
  onOpenUploadModal,
  selectedMemberName 
}) {
  const [selectedSpecialty, setSelectedSpecialty] = useState('All Specialties');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedDocId, setCopiedDocId] = useState(null);

  // Filter documents
  const filteredDocs = documents.filter(doc => {
    const matchesSpecialty = selectedSpecialty === 'All Specialties' || doc.specialty === selectedSpecialty;
    const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          doc.doctorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          doc.hospital.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          doc.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          doc.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesSpecialty && matchesSearch;
  });

  // Calculate count per specialty
  const getSpecialtyCount = (spec) => {
    if (spec === 'All Specialties') return documents.length;
    return documents.filter(d => d.specialty === spec).length;
  };

  const handleShareWhatsApp = (doc) => {
    const text = `*CuraFamily India - Medical Record*\nPatient: ${selectedMemberName}\nTitle: ${doc.title}\nSpecialty: ${doc.specialty}\nDoctor: ${doc.doctorName} (${doc.hospital})\nDate: ${doc.docDate}\nKey Findings: ${doc.tags.join(', ')}\nSummary: ${doc.summary}`;
    navigator.clipboard?.writeText(text);
    setCopiedDocId(doc.id);
    setTimeout(() => setCopiedDocId(null), 2500);
  };

  // Specialty color map
  const specialtyColorMap = {
    'Cardiology': 'bg-rose-50 text-rose-700 border-rose-200',
    'Diabetology & Endocrinology': 'bg-teal-50 text-teal-700 border-teal-200',
    'Orthopedics': 'bg-amber-50 text-amber-700 border-amber-200',
    'Ophthalmology': 'bg-sky-50 text-sky-700 border-sky-200',
    'Pathology & Lab Diagnostics': 'bg-purple-50 text-purple-700 border-purple-200',
    'Ayurveda & Wellness': 'bg-emerald-50 text-emerald-700 border-emerald-200'
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs mb-8">
      
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-teal-50 text-teal-700">
            <FolderArchive className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                Shared Medical Document Vault
              </h2>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-50 text-teal-700 border border-teal-200/60">
                ABHA Integrated
              </span>
            </div>
            <p className="text-xs text-slate-600">
              Organized by medical specialty • Apollo, Max, Fortis, Dr Lal PathLabs
            </p>
          </div>
        </div>

        <button
          onClick={onOpenUploadModal}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-md shadow-teal-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <UploadCloud className="w-4 h-4" />
          <span>Upload Medical Record</span>
        </button>
      </div>

      {/* Specialty Filter Navigation Pills */}
      <div className="my-5">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {SPECIALTY_CATEGORIES.map((spec) => {
            const isSelected = selectedSpecialty === spec;
            const count = getSpecialtyCount(spec);

            return (
              <button
                key={spec}
                onClick={() => setSelectedSpecialty(spec)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  isSelected 
                    ? 'bg-teal-700 text-white shadow-sm shadow-teal-700/20' 
                    : 'bg-slate-100 hover:bg-slate-200/80 text-slate-600'
                }`}
              >
                <span>{spec}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  isSelected ? 'bg-teal-800 text-teal-100' : 'bg-slate-200/70 text-slate-600 font-bold'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Search Bar */}
      <div className="mb-6 relative max-w-md">
        <Search className="w-3.5 h-3.5 text-slate-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by specialty, doctor, lab parameter (e.g. HbA1c, Echo, Max)..."
          className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition"
        />
      </div>

      {/* Document Grid */}
      {filteredDocs.length === 0 ? (
        <div className="text-center py-12 px-4 rounded-2xl bg-slate-50 border border-dashed border-slate-200">
          <FolderArchive className="w-8 h-8 text-slate-600 mx-auto mb-2" />
          <p className="text-sm font-semibold text-slate-700">No medical documents in this category</p>
          <p className="text-xs text-slate-600 mt-1">Try switching specialty filters or upload a new report</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredDocs.map((doc) => {
            const badgeClass = specialtyColorMap[doc.specialty] || 'bg-slate-100 text-slate-700 border-slate-200';

            return (
              <div 
                key={doc.id}
                className="bg-white rounded-2xl border border-slate-200/90 p-5 hover:border-teal-300 hover:shadow-md hover:shadow-slate-100 transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Top: Specialty badge, ABHA verified */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${badgeClass}`}>
                      {doc.specialty}
                    </span>

                    {doc.verifiedAbha && (
                      <span className="flex items-center gap-1 text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                        <ShieldCheck className="w-3 h-3 text-emerald-600" />
                        ABHA Verified
                      </span>
                    )}
                  </div>

                  {/* Title & Document Type */}
                  <h3 className="text-sm font-extrabold text-slate-900 tracking-tight leading-snug">
                    {doc.title}
                  </h3>
                  <p className="text-[11px] text-teal-700 font-medium mt-0.5">
                    {doc.docType} • {doc.fileSize}
                  </p>

                  {/* Doctor & Hospital */}
                  <div className="mt-3 space-y-1 text-xs text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <Stethoscope className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                      <span className="font-semibold text-slate-800 truncate">{doc.doctorName}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Hospital className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                      <span className="truncate text-[11px]">{doc.hospital}</span>
                    </div>
                  </div>

                  {/* Clinical Tags */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {doc.tags.map((tag, idx) => (
                      <span 
                        key={idx}
                        className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-slate-100 text-slate-700 border border-slate-200/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Clinical Summary Snippet */}
                  <p className="mt-3 text-[11px] text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-200/60 leading-relaxed line-clamp-2">
                    {doc.summary}
                  </p>
                </div>

                {/* Bottom Card Actions */}
                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div className="text-[10px] text-slate-600 flex items-center gap-1 font-medium">
                    <Calendar className="w-3 h-3" />
                    <span>{formatIndianDate(doc.docDate)}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {/* Share via WhatsApp */}
                    <button
                      onClick={() => handleShareWhatsApp(doc)}
                      className="p-1.5 rounded-lg text-slate-600 hover:text-emerald-700 hover:bg-emerald-50 transition border border-transparent hover:border-emerald-200"
                      title="Copy clinical summary formatted for WhatsApp family group"
                    >
                      {copiedDocId === doc.id ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Share2 className="w-4 h-4" />
                      )}
                    </button>

                    {/* View Report Details */}
                    <button
                      onClick={() => onViewDocument(doc)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-50 hover:bg-teal-600 hover:text-white text-teal-800 text-xs font-bold border border-teal-200 hover:border-transparent transition"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Record</span>
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
