$(document).ready(function() {
    let currentFilter = 'all';

    $('#addBtn').click(function() {
        const title = $('#todoInput').val().trim();
        if (title === '') {
            alert('Please enter a task');
            return;
        }

        $.ajax({
            url: '/Todo/Create',
            type: 'POST',
            contentType: 'application/json',
            data: JSON.stringify({ title: title }),
            success: function(data) {
                const newItem = createTodoElement(data);
                $('#todoList').prepend(newItem);
                $('#todoInput').val('');
                applyFilter();
            },
            error: function() {
                alert('Error adding task');
            }
        });
    });

    $('#todoInput').keypress(function(e) {
        if (e.which === 13) {
            $('#addBtn').click();
        }
    });

    $(document).on('change', '.todo-checkbox', function() {
        const $item = $(this).closest('.todo-item');
        const id = $item.data('id');
        const isCompleted = $(this).is(':checked');
        const title = $item.find('.todo-text').text();

        $.ajax({
            url: '/Todo/Update',
            type: 'PUT',
            contentType: 'application/json',
            data: JSON.stringify({ 
                id: id, 
                title: title, 
                isCompleted: isCompleted 
            }),
            success: function() {
                $item.toggleClass('completed', isCompleted);
                applyFilter();
            },
            error: function() {
                alert('Error updating task');
                $(this).prop('checked', !isCompleted);
            }
        });
    });

    $(document).on('click', '.delete-btn', function() {
        const $item = $(this).closest('.todo-item');
        const id = $item.data('id');

        if (!confirm('Are you sure you want to delete this task?')) {
            return;
        }

        $.ajax({
            url: '/Todo/Delete?id=' + id,
            type: 'DELETE',
            success: function() {
                $item.fadeOut(300, function() {
                    $(this).remove();
                });
            },
            error: function() {
                alert('Error deleting task');
            }
        });
    });

    $('.filter-btn').click(function() {
        $('.filter-btn').removeClass('active');
        $(this).addClass('active');
        currentFilter = $(this).data('filter');
        applyFilter();
    });

    function createTodoElement(todo) {
        return `
            <li class="todo-item ${todo.isCompleted ? 'completed' : ''}" data-id="${todo.id}">
                <input type="checkbox" class="todo-checkbox" ${todo.isCompleted ? 'checked' : ''} />
                <span class="todo-text">${escapeHtml(todo.title)}</span>
                <button class="delete-btn">Delete</button>
            </li>
        `;
    }

    function applyFilter() {
        $('.todo-item').each(function() {
            const isCompleted = $(this).hasClass('completed');
            
            if (currentFilter === 'all') {
                $(this).show();
            } else if (currentFilter === 'active') {
                $(this).toggle(!isCompleted);
            } else if (currentFilter === 'completed') {
                $(this).toggle(isCompleted);
            }
        });
    }

    function escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, m => map[m]);
    }
});
