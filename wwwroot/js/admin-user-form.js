// Shared JS for CreateUser and EditUser forms
$(function () {
	function isValidEmail(email) {
		return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
	}
	function meetsPasswordRules(pwd) {
		if (!pwd || pwd.length < 6) return false;
		return /[A-Z]/.test(pwd) && /[a-z]/.test(pwd) && /\d/.test(pwd);
	}

	const $form = $('#userForm');
	if ($form.length === 0) return;

	const $error = $('#userFormError');
	function showError(msg) {
		if (!$error.length) return;
		$error.text(msg).removeClass('d-none');
	}
	function clearError() {
		if (!$error.length) return;
		$error.addClass('d-none').text('');
	}

	$form.on('submit', function (e) {
		e.preventDefault();
		clearError();

		const firstName = $('#FirstName').val() || '';
		const lastName = $('#LastName').val() || '';
		const email = $('#Email').val() || '';
		const role = $('#Role').val() || '';
		const pwdInput = $('#Password'); // present in Create, not in Edit
		const password = pwdInput.length ? (pwdInput.val() || '') : null;

		if (!firstName.trim()) return showError('First name is required.');
		if (!lastName.trim()) return showError('Last name is required.');
		if (!isValidEmail(email)) return showError('Valid email is required.');
		if (!role) return showError('Role is required.');
		if (pwdInput.length && !meetsPasswordRules(password)) {
			return showError('Password must have upper, lower, number and be at least 6 chars.');
		}

		alert('Form submitted (demo). Replace with API call.');
	});

	// If query contains ?id=..., prefill demo data (Edit page)
	const params = new URLSearchParams(window.location.search);
	const id = params.get('id');
	if (id && $('#Id').length) {
		$('#Id').val(id);
		$('#FirstName').val('Demo');
		$('#LastName').val('User');
		$('#Email').val('demo@metaclass.am');
		$('#Role').val('Teacher');
	}
});

