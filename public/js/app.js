// App State
let currentCategory = 'all';
let currentColor = '#FFFFFF';
let currentEditingNoteId = null;
let viewMode = 'grid'; // or 'list'
let allNotes = [];

// DOM Elements
const notesContainer = document.getElementById('notesContainer');
const noteModal = document.getElementById('noteModal');
const createNoteBtn = document.getElementById('createNoteBtn');
const closeModalBtn = document.getElementById('closeModal');
const saveNoteBtn = document.getElementById('saveNoteBtn');
const deleteNoteBtn = document.getElementById('deleteNoteBtn');
const cancelBtn = document.getElementById('cancelBtn');
const searchInput = document.getElementById('searchInput');
const noteTitle = document.getElementById('noteTitle');
const noteContent = document.getElementById('noteContent');
const noteCategory = document.getElementById('noteCategory');
const notePriority = document.getElementById('notePriority');
const notePinned = document.getElementById('notePinned');
const colorBtns = document.querySelectorAll('.color-btn');
const navItems = document.querySelectorAll('.nav-item');
const pageTitle = document.getElementById('pageTitle');
const gridViewBtn = document.getElementById('gridViewBtn');
const listViewBtn = document.getElementById('listViewBtn');
const alertToast = document.getElementById('alertToast');

// Event Listeners
createNoteBtn.addEventListener('click', openNewNoteModal);
closeModalBtn.addEventListener('click', closeModal);
cancelBtn.addEventListener('click', closeModal);
saveNoteBtn.addEventListener('click', saveNote);
deleteNoteBtn.addEventListener('click', deleteNote);
searchInput.addEventListener('input', handleSearch);
gridViewBtn.addEventListener('click', () => setViewMode('grid'));
listViewBtn.addEventListener('click', () => setViewMode('list'));

colorBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    colorBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentColor = btn.dataset.color;
    document.querySelector('.modal-content').style.background = currentColor;
  });
});

navItems.forEach(item => {
  item.addEventListener('click', () => {
    navItems.forEach(i => i.classList.remove('active'));
    item.classList.add('active');
    currentCategory = item.dataset.category;
    pageTitle.textContent = item.querySelector('span').textContent;
    loadNotes();
  });
});

// Close modal when clicking outside
noteModal.addEventListener('click', (e) => {
  if (e.target === noteModal) {
    closeModal();
  }
});

// Initialize the app
window.addEventListener('DOMContentLoaded', () => {
  loadNotes();
});

// Load notes from server
async function loadNotes() {
  try {
    const response = await fetch('/api/notes');
    const data = await response.json();
    
    if (data.success) {
      allNotes = data.data;
      filterAndRenderNotes();
    }
  } catch (error) {
    console.error('Error loading notes:', error);
    showAlert('Error loading notes', 'error');
  }
}

// Filter notes based on category
function filterAndRenderNotes() {
  let filteredNotes = allNotes;

  if (currentCategory !== 'all') {
    filteredNotes = filteredNotes.filter(note => note.category === currentCategory);
  }

  renderNotes(filteredNotes);
}

// Render notes
function renderNotes(notes) {
  if (notes.length === 0) {
    notesContainer.innerHTML = `
      <div class="empty-state">
        <i class="fas fa-inbox"></i>
        <h3>No notes found</h3>
        <p>Create your first note to get started</p>
      </div>
    `;
    return;
  }

  notesContainer.innerHTML = notes.map(note => `
    <div class="note-card" data-id="${note.id}" style="background-color: ${note.color}">
      <div class="note-header">
        <div class="note-title">${escapeHtml(note.title)}</div>
        <div class="note-actions">
          <button class="note-action-btn pin-btn" title="Pin note" data-id="${note.id}">
            <i class="fas fa-thumbtack" style="opacity: ${note.isPinned ? 1 : 0.3}"></i>
          </button>
          <button class="note-action-btn edit-btn" title="Edit note" data-id="${note.id}">
            <i class="fas fa-edit"></i>
          </button>
        </div>
      </div>
      <div class="note-content-preview">${escapeHtml(note.content)}</div>
      <div class="note-meta">
        <span class="note-badge ${note.priority}">${note.priority}</span>
        <span class="note-category">${note.category}</span>
        <span>${formatDate(note.updatedAt)}</span>
      </div>
    </div>
  `).join('');

  // Add event listeners to note cards
  document.querySelectorAll('.note-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (!e.target.closest('.note-actions')) {
        openNoteModal(card.dataset.id);
      }
    });
  });

  document.querySelectorAll('.edit-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openNoteModal(btn.dataset.id);
    });
  });

  document.querySelectorAll('.pin-btn').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      e.stopPropagation();
      await togglePin(btn.dataset.id);
    });
  });
}

// Open new note modal
function openNewNoteModal() {
  currentEditingNoteId = null;
  noteTitle.value = '';
  noteContent.value = '';
  noteCategory.value = 'general';
  notePriority.value = 'medium';
  notePinned.checked = false;
  currentColor = '#FFFFFF';
  
  // Set active color button
  document.querySelectorAll('.color-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelector('[data-color="#FFFFFF"]').classList.add('active');
  
  deleteNoteBtn.style.display = 'none';
  document.querySelector('.modal-content').style.background = '#FFFFFF';
  
  openModal();
}

// Open existing note modal
async function openNoteModal(id) {
  try {
    const response = await fetch(`/api/notes/${id}`);
    const data = await response.json();
    
    if (data.success) {
      const note = data.data;
      currentEditingNoteId = id;
      
      noteTitle.value = note.title;
      noteContent.value = note.content;
      noteCategory.value = note.category;
      notePriority.value = note.priority;
      notePinned.checked = note.isPinned;
      currentColor = note.color;
      
      // Set active color button
      document.querySelectorAll('.color-btn').forEach(btn => btn.classList.remove('active'));
      document.querySelector(`[data-color="${note.color}"]`).classList.add('active');
      
      deleteNoteBtn.style.display = 'block';
      document.querySelector('.modal-content').style.background = note.color;
      
      openModal();
    }
  } catch (error) {
    console.error('Error loading note:', error);
    showAlert('Error loading note', 'error');
  }
}

// Open modal
function openModal() {
  noteModal.classList.add('show');
  document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
  noteModal.classList.remove('show');
  document.body.style.overflow = 'auto';
}

// Save note
async function saveNote() {
  const title = noteTitle.value.trim();
  const content = noteContent.value.trim();
  const category = noteCategory.value;
  const priority = notePriority.value;
  const isPinned = notePinned.checked;
  
  if (!title && !content) {
    showAlert('Please enter a title or content', 'error');
    return;
  }

  try {
    const method = currentEditingNoteId ? 'PUT' : 'POST';
    const url = currentEditingNoteId ? `/api/notes/${currentEditingNoteId}` : '/api/notes';
    
    const response = await fetch(url, {
      method: method,
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        title: title || 'Untitled',
        content,
        category,
        priority,
        color: currentColor,
        isPinned
      })
    });

    const data = await response.json();
    
    if (data.success) {
      showAlert(currentEditingNoteId ? 'Note updated!' : 'Note created!', 'success');
      closeModal();
      loadNotes();
    } else {
      showAlert(data.error, 'error');
    }
  } catch (error) {
    console.error('Error saving note:', error);
    showAlert('Error saving note', 'error');
  }
}

// Delete note
async function deleteNote() {
  if (!currentEditingNoteId) return;
  
  if (!confirm('Are you sure you want to delete this note?')) {
    return;
  }

  try {
    const response = await fetch(`/api/notes/${currentEditingNoteId}`, {
      method: 'DELETE'
    });

    const data = await response.json();
    
    if (data.success) {
      showAlert('Note deleted!', 'success');
      closeModal();
      loadNotes();
    } else {
      showAlert(data.error, 'error');
    }
  } catch (error) {
    console.error('Error deleting note:', error);
    showAlert('Error deleting note', 'error');
  }
}

// Toggle pin
async function togglePin(id) {
  try {
    const response = await fetch(`/api/notes/${id}/pin`, {
      method: 'PATCH'
    });

    const data = await response.json();
    
    if (data.success) {
      loadNotes();
    }
  } catch (error) {
    console.error('Error toggling pin:', error);
    showAlert('Error updating note', 'error');
  }
}

// Search notes
async function handleSearch(e) {
  const query = e.target.value.trim();
  
  if (query === '') {
    filterAndRenderNotes();
    return;
  }

  try {
    const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
    const data = await response.json();
    
    if (data.success) {
      renderNotes(data.data);
    }
  } catch (error) {
    console.error('Error searching notes:', error);
  }
}

// Set view mode
function setViewMode(mode) {
  viewMode = mode;
  
  if (mode === 'grid') {
    gridViewBtn.classList.add('active');
    listViewBtn.classList.remove('active');
    notesContainer.classList.remove('list-view');
  } else {
    listViewBtn.classList.add('active');
    gridViewBtn.classList.remove('active');
    notesContainer.classList.add('list-view');
  }
}

// Show alert toast
function showAlert(message, type = 'success') {
  alertToast.textContent = message;
  alertToast.className = `alert-toast show ${type}`;
  
  setTimeout(() => {
    alertToast.classList.remove('show');
  }, 3000);
}

// Utility functions
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function formatDate(dateString) {
  const date = new Date(dateString);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  if (date.toDateString() === today.toDateString()) {
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  } else if (date.toDateString() === yesterday.toDateString()) {
    return 'Yesterday';
  } else if (date.getFullYear() === today.getFullYear()) {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  } else {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: '2-digit' });
  }
}
