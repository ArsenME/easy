// Client-side rendering for Equipment Inventory
$(function () {
	// Mock data; replace with fetch('/api/equipment') if available
	const equipment = [
		{ id: 1, name: 'Projector', category: 'AV', total: 10, available: 6, description: '4K capable', isActive: true },
		{ id: 2, name: 'Laptop', category: 'Computers', total: 20, available: 5, description: 'i7, 16GB RAM', isActive: true },
		{ id: 3, name: 'Microphone', category: 'AV', total: 8, available: 0, description: null, isActive: false }
	];

	function render() {
		const $tbody = $('#equipmentBody');
		$tbody.empty();
		equipment.forEach(e => {
			const statusBadge = e.isActive ? 'bg-success' : 'bg-danger';
			const statusText = e.isActive ? 'Active' : 'Inactive';
			const row = `
				<tr>
					<td><i class="fas fa-box text-primary me-2"></i><strong>${e.name}</strong></td>
					<td><span class="badge bg-secondary">${e.category}</span></td>
					<td><span class="badge bg-primary">${e.total}</span></td>
					<td><span class="badge bg-success">${e.available}</span></td>
					<td><small class="text-muted">${e.description ? e.description : 'N/A'}</small></td>
					<td><span class="badge ${statusBadge}">${statusText}</span></td>
				</tr>
			`;
			$tbody.append(row);
		});
	}

	render();
});

