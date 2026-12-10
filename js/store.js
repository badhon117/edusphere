/* ============================================
   EduSphere — Mock Data Store
   ============================================ */

const Store = {
  // ড্রাইভ লিংক উদাহরণ
  materials: [
    {
      id: 1,
      title: 'অনার্স ১ম বর্ষ সিলেবাস',
      type: 'Google Drive PDF',
      link: 'https://drive.google.com/file/d/example',
      program: 'Honours Part-1'
    },
    {
      id: 2,
      title: 'অনার্স ২য় বর্ষ (ইউনিট-১) নোটস',
      type: 'Google Drive PDF',
      link: 'https://drive.google.com/file/d/example2',
      program: 'Honours Part-2'
    }
  ],

  // স্টুডেন্ট লিস্ট
  students: [
    { id: 101, name: 'Ayesha Siddiqua', email: 'ayesha@example.com', batch: 'Batch A', status: 'Active', progress: '75%' },
    { id: 102, name: 'Tanvir Hasan', email: 'tanvir@example.com', batch: 'Batch B', status: 'Active', progress: '60%' },
    { id: 103, name: 'Rafiul Islam', email: 'rafi@example.com', batch: 'Batch A', status: 'Pending', progress: '0%' }
  ],

  // টিচারের কোর্স/সাবজেক্ট
  subjects: [
    { id: 1, name: 'ICT (Information Technology)', chapters: 10, students: 45 },
    { id: 2, name: 'Mathematics', chapters: 12, students: 30 }
  ]
};

