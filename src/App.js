import React, { useState } from 'react';

// Component للصاروخ المتحرك
function MovingRocket() {
  return (
    <div style={{
      display: 'inline-block',
      fontSize: '40px',
      animation: 'rocketMove 3s ease-in-out infinite',
      marginLeft: '20px'
    }}>
      🚀
      <style>{`
        @keyframes rocketMove {
          0% { transform: translateX(0px) translateY(0px) rotate(0deg); }
          25% { transform: translateX(15px) translateY(-10px) rotate(10deg); }
          50% { transform: translateX(0px) translateY(-5px) rotate(0deg); }
          75% { transform: translateX(-15px) translateY(-10px) rotate(-10deg); }
          100% { transform: translateX(0px) translateY(0px) rotate(0deg); }
        }
      `}</style>
    </div>
  );
}

// Component للكارد الخاص بالمشاريع
function ProjectCard({ project, onClick, isActive, onDelete, onToggleComplete }) {
  return (
    <div 
      style={{
        border: '2px solid #0B2E59',
        padding: '20px',
        margin: '10px',
        borderRadius: '12px',
        backgroundColor: isActive ? '#0B2E59' : 'white',
        color: isActive ? 'white' : '#0B2E59',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        textAlign: 'center',
        opacity: project.completed ? 0.6 : 1
      }}
    >
      <div style={{ fontSize: '35px', marginBottom: '10px' }}>{project.icon}</div>
      <h3 style={{ 
        margin: '0 0 15px 0', 
        fontSize: '17px',
        textDecoration: project.completed ? 'line-through' : 'none'
      }}>
        {project.name}
      </h3>
      
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <button
          onClick={() => onClick(project.name)}
          style={{
            backgroundColor: isActive ? 'white' : '#0B2E59',
            color: isActive ? '#0B2E59' : 'white',
            border: 'none',
            padding: '8px 15px',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '13px'
          }}
        >
          {isActive ? 'إلغاء' : 'تفعيل'}
        </button>
        
        <button
          onClick={onToggleComplete}
          style={{
            backgroundColor: project.completed ? '#28a745' : '#ffc107',
            color: 'white',
            border: 'none',
            padding: '8px 15px',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '13px'
          }}
        >
          {project.completed ? '✓ مكتمل' : 'تمييز كمكتمل'}
        </button>
        
        <button
          onClick={onDelete}
          style={{
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            padding: '8px 15px',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '13px'
          }}
        >
          🗑️ حذف
        </button>
      </div>
    </div>
  );
}

// Component الرئيسي للقسم
function TechDepartment() {
  const [showTasks, setShowTasks] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [clickCount, setClickCount] = useState(0);
  const [newProjectName, setNewProjectName] = useState('');
  
  // قائمة المشاريع
  const [projects, setProjects] = useState([
    { name: 'Email Automation', icon: '📧', completed: false },
    { name: 'IEEE Chatbot', icon: '🤖', completed: false },
    { name: 'AR Cards', icon: '🎮', completed: false },
    { name: 'IEEE 2D Game', icon: '🕹️', completed: false }
  ]);

  const handleProjectClick = (projectName) => {
    setActiveProject(activeProject === projectName ? null : projectName);
    setClickCount(clickCount + 1);
  };

  // إضافة مشروع جديد
  const handleAddProject = () => {
    if (newProjectName.trim() !== '') {
      const newProject = {
        name: newProjectName,
        icon: '⭐',
        completed: false
      };
      setProjects([...projects, newProject]);
      setNewProjectName('');
    }
  };

  // حذف مشروع
  const handleDeleteProject = (index) => {
    const updatedProjects = projects.filter((_, i) => i !== index);
    setProjects(updatedProjects);
    if (activeProject === projects[index].name) {
      setActiveProject(null);
    }
  };

  // تمييز المشروع كمكتمل
  const handleToggleComplete = (index) => {
    const updatedProjects = [...projects];
    updatedProjects[index].completed = !updatedProjects[index].completed;
    setProjects(updatedProjects);
  };

  return (
    <div style={{ 
      fontFamily: 'Cairo, sans-serif', 
      direction: 'rtl',
      backgroundColor: '#f5f7fa',
      minHeight: '100vh'
    }}>
      {/* Header مع الصاروخ */}
      <div style={{
        backgroundColor: '#0B2E59',
        color: 'white',
        padding: '40px 20px',
        textAlign: 'center',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap' }}>
          <h1 style={{ margin: '0', fontSize: '36px' }}>قسم التقنية – IEEE</h1>
          <MovingRocket />
        </div>
        <p style={{ margin: '10px 0 0 0', fontSize: '18px', opacity: '0.9' }}>Technology Department</p>
      </div>

      {/* Main Content */}
      <div style={{ 
        maxWidth: '1000px', 
        margin: '0 auto', 
        padding: '40px 20px' 
      }}>
        
        {/* مقدمة مع صورة */}
        <div style={{
          backgroundColor: 'white',
          padding: '30px',
          borderRadius: '15px',
          marginBottom: '30px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.08)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '15px' }}>
            <div style={{ fontSize: '50px' }}>💻</div>
            <h2 style={{ color: '#0B2E59', margin: '0' }}>نبذة عن القسم</h2>
          </div>
          <p style={{ lineHeight: '1.9', fontSize: '16px', color: '#333', margin: '0' }}>
            قسم التقنية في IEEE هو القسم المسؤول عن تطوير وإدارة المشاريع التقنية 
            والتطبيقات الرقمية للمنظمة. نعمل على تقديم حلول تقنية مبتكرة ودعم 
            الفعاليات بالأدوات التكنولوجية اللازمة.
          </p>
        </div>

        {/* مهام القسم */}
        <div style={{ marginBottom: '30px' }}>
          <h2 style={{ color: '#0B2E59', fontSize: '28px', marginBottom: '20px' }}>مهام القسم</h2>
          
          {/* ورش العمل - أيقونة جديدة */}
          <div style={{
            backgroundColor: 'white',
            padding: '25px',
            borderRadius: '15px',
            marginBottom: '20px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.08)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px' }}>
              <div style={{ fontSize: '40px' }}>🛠️</div>
              <h3 style={{ color: '#0B2E59', margin: '0' }}>ورش العمل</h3>
            </div>
            
            <p style={{ marginBottom: '10px', color: '#555' }}>
              استلام المهام من رئيسة القسم مثل:
            </p>
            <ul style={{ lineHeight: '1.8', color: '#333' }}>
              <li>تجهيز محتوى تقني لورش العمل</li>
              <li>تقديم الدعم الفني خلال الفعاليات</li>
              <li>إعداد العروض التقديمية التقنية</li>
            </ul>
            
            <button 
              onClick={() => setShowTasks(!showTasks)}
              style={{
                backgroundColor: '#0B2E59',
                color: 'white',
                border: 'none',
                padding: '12px 24px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '15px',
                marginTop: '10px',
                boxShadow: '0 2px 5px rgba(11,46,89,0.3)'
              }}
            >
              {showTasks ? '⬆️ إخفاء التفاصيل' : '⬇️ عرض المزيد من التفاصيل'}
            </button>
            
            {showTasks && (
              <div style={{
                marginTop: '20px',
                padding: '20px',
                backgroundColor: '#e8f0f7',
                borderRadius: '10px',
                borderRight: '4px solid #0B2E59'
              }}>
                <p style={{ margin: '0', color: '#333' }}>
                  ⚙️ يتم التنسيق المستمر مع فريق الإدارة لضمان جاهزية جميع 
                  المتطلبات التقنية قبل موعد الورشة بوقت كافٍ.
                </p>
              </div>
            )}
          </div>

          {/* المشاريع التقنية */}
          <div style={{
            backgroundColor: 'white',
            padding: '25px',
            borderRadius: '15px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.08)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px' }}>
              <div style={{ fontSize: '40px' }}>⚡</div>
              <h3 style={{ color: '#0B2E59', margin: '0' }}>المشاريع التقنية</h3>
            </div>
            
            {/* إضافة مشروع جديد */}
            <div style={{ 
              marginBottom: '25px', 
              padding: '20px', 
              backgroundColor: '#f8f9fa', 
              borderRadius: '10px',
              border: '2px dashed #0B2E59'
            }}>
              <p style={{ margin: '0 0 10px 0', color: '#555', fontWeight: 'bold' }}>
                إضافة مشروع جديد:
              </p>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <input
                  type="text"
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                  placeholder="اسم المشروع..."
                  style={{
                    flex: '1',
                    minWidth: '200px',
                    padding: '12px',
                    border: '2px solid #0B2E59',
                    borderRadius: '8px',
                    fontSize: '15px',
                    fontFamily: 'Cairo, sans-serif'
                  }}
                />
                <button
                  onClick={handleAddProject}
                  style={{
                    backgroundColor: '#0B2E59',
                    color: 'white',
                    border: 'none',
                    padding: '12px 25px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '15px',
                    fontWeight: 'bold'
                  }}
                >
                  ➕ إضافة مشروع
                </button>
              </div>
            </div>
            
            <p style={{ color: '#555', marginBottom: '20px' }}>
              المشاريع الحالية ({projects.length}):
            </p>
            
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '15px'
            }}>
              {projects.map((project, index) => (
                <ProjectCard 
                  key={index}
                  project={project}
                  onClick={() => handleProjectClick(project.name)}
                  isActive={activeProject === project.name}
                  onDelete={() => handleDeleteProject(index)}
                  onToggleComplete={() => handleToggleComplete(index)}
                />
              ))}
            </div>

            {activeProject && (
              <div style={{
                marginTop: '25px',
                padding: '20px',
                backgroundColor: '#0B2E59',
                color: 'white',
                borderRadius: '10px',
                textAlign: 'center',
                boxShadow: '0 3px 10px rgba(11,46,89,0.3)'
              }}>
                ✅ المشروع النشط: <strong>{activeProject}</strong>
              </div>
            )}
          </div>
        </div>

        {/* Counter بسيط */}
        <div style={{
          textAlign: 'center',
          padding: '25px',
          backgroundColor: 'white',
          borderRadius: '15px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.08)'
        }}>
          <div style={{ fontSize: '35px', marginBottom: '10px' }}>📊</div>
          <p style={{ margin: '0', color: '#666', fontSize: '16px' }}>
            عدد المشاريع المفعلة : <strong style={{ color: '#0B2E59', fontSize: '24px' }}>{clickCount}</strong>
          </p>
        </div>

      </div>

      {/* Footer */}
      <div style={{
        backgroundColor: '#0B2E59',
        color: 'white',
        textAlign: 'center',
        padding: '25px',
        marginTop: '50px'
      }}>
        <p style={{ margin: '0', opacity: '0.9' }}>© 2025 IEEE Technology Department</p>
      </div>
    </div>
  );
}

// App Component
export default function App() {
  return (
    <div>
      <link 
        href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap" 
        rel="stylesheet" 
      />
      <TechDepartment />
    </div>
  );
}