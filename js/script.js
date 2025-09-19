let currentTopic = '';

function openModal(topic) {
    currentTopic = topic;
    document.getElementById('modalTitle').textContent = `¿Qué piensas sobre: ${topic}?`;
    document.getElementById('commentModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('commentModal').style.display = 'none';
    document.body.style.overflow = 'auto';
    document.getElementById('commentForm').reset();
}

function submitComment(event) {
    event.preventDefault();
    
    const nombre = document.getElementById('nombre').value;
    const correo = document.getElementById('correo').value;
    const comentario = document.getElementById('comentario').value;
    
    alert(`¡Gracias ${nombre}!\n\nTu comentario sobre "${currentTopic}" ha sido enviado:\n\n"${comentario}"`);
    closeModal();
}

window.onclick = function(event) {
    const modal = document.getElementById('commentModal');
    if (event.target === modal) {
        closeModal();
    }
}