// Client-side rendering for Classrooms
$(function () {
	// Mock data; replace with fetch('/api/classrooms') if available
	const classrooms = [
		{ id: 1, roomNumber: '101', building: 'Main', capacity: 30, features: ['Projector', 'AC'], isActive: true },
		{ id: 2, roomNumber: '202', building: 'North', capacity: 45, features: ['Whiteboard'], isActive: false },
		{ id: 3, roomNumber: '305', building: 'South', capacity: 20, features: ['Projector', 'Whiteboard', 'AC'], isActive: true }
	];

	function render() {
		const $grid = $('#classroomsGrid');
		$grid.empty();
		classrooms.forEach(c => {
			const statusBadge = c.isActive ? 'bg-success' : 'bg-danger';
			const statusText = c.isActive ? 'Active' : 'Inactive';
			const features = c.features && c.features.length ? c.features.join(', ') : 'None';
			const card = `
				<div class="col-md-4">
					<div class="card h-100">
						<div class="card-header bg-metaclass-blue text-white">
							<h5 class="mb-0"><i class="fas fa-door-open"></i> Room ${c.roomNumber}</h5>
						</div>
						<div class="card-body">
							<p><i class="fas fa-building"></i> <strong>Building:</strong> ${c.building}</p>
							<p><i class="fas fa-users"></i> <strong>Capacity:</strong> ${c.capacity}</p>
							<div class="mb-2"><strong>Features:</strong> ${features}</div>
						</div>
						<div class="card-footer">
							<span class="badge ${statusBadge}">${statusText}</span>
						</div>
					</div>
				</div>
			`;
			$grid.append(card);
		});
	}

	render();
});

