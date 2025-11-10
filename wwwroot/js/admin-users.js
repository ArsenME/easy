// Client-side rendering for Manage Users
$(function () {
	// Mock data; replace with fetch('/api/users') if available
	const users = [
		{ id: 1, fullName: 'Alice Johnson', email: 'alice@metaclass.am', role: 'Admin' },
		{ id: 2, fullName: 'Bob Teacher', email: 'bob@metaclass.am', role: 'Teacher' },
		{ id: 3, fullName: 'Charlie Student', email: 'charlie@metaclass.am', role: 'Student' }
	];

	function renderUsers(list) {
		const $tbody = $('#usersBody');
		$tbody.empty();
		list.forEach(user => {
			const roleBadge = user.role === 'Admin' ? 'bg-danger' : 'bg-primary';
			const row = `
				<tr>
					<td><i class="fas fa-user-circle text-primary me-2"></i>${user.fullName}</td>
					<td>${user.email}</td>
					<td><span class="badge ${roleBadge}">${user.role}</span></td>
					<td class="text-end">
						<button class="btn btn-sm btn-outline-primary me-1" data-action="edit" data-id="${user.id}">
							<i class="fas fa-edit"></i> Edit
						</button>
						<button class="btn btn-sm btn-outline-warning me-1" data-action="reset" data-id="${user.id}">
							<i class="fas fa-key"></i> Reset
						</button>
						<button class="btn btn-sm btn-outline-danger" data-action="delete" data-id="${user.id}">
							<i class="fas fa-trash"></i> Delete
						</button>
					</td>
				</tr>
			`;
			$tbody.append(row);
		});
	}

	$('#usersBody').on('click', 'button[data-action]', function () {
		const action = $(this).data('action');
		const id = Number($(this).data('id'));
		const user = users.find(u => u.id === id);
		if (!user) return;
		if (action === 'edit') {
			alert('Edit user: ' + user.fullName);
		} else if (action === 'reset') {
			if (confirm('Reset password for ' + user.fullName + '?')) {
				alert('Password reset link sent (demo).');
			}
		} else if (action === 'delete') {
			if (confirm('Delete ' + user.fullName + '? This action cannot be undone.')) {
				const idx = users.findIndex(u => u.id === id);
				if (idx >= 0) {
					users.splice(idx, 1);
					renderUsers(users);
				}
			}
		}
	});

	$('#addUserBtn').on('click', function (e) {
		e.preventDefault();
		alert('Create user (demo). Replace with a modal/form.');
	});

	renderUsers(users);
});

