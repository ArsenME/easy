// Auth-specific JS for Login and Change Password pages
$(function () {
	// Utility: email validation
	function isValidEmail(email) {
		const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		return pattern.test(email);
	}

	// Utility: password complexity (>=6, upper, lower, digit)
	function meetsPasswordRules(pwd) {
		if (!pwd || pwd.length < 6) return false;
		const hasUpper = /[A-Z]/.test(pwd);
		const hasLower = /[a-z]/.test(pwd);
		const hasDigit = /\d/.test(pwd);
		return hasUpper && hasLower && hasDigit;
	}

	// Inject invalid feedback helper if not present
	function ensureInvalidFeedback($input) {
		const id = $input.attr('id') || '';
		const $container = $input.closest('.mb-3, .input-group, .form-group');
		if ($container.find('.invalid-feedback').length === 0) {
			const $feedback = $('<div class="invalid-feedback"></div>');
			// Place after input (if input-group, after the group)
			if ($input.closest('.input-group').length) {
				$input.closest('.input-group').after($feedback);
			} else {
				$input.after($feedback);
			}
		}
		return $container.find('.invalid-feedback').first();
	}

	// Disable/enable submit button with spinner
	function setSubmitting($btn, submitting) {
		if (!$btn || $btn.length === 0) return;
		if (submitting) {
			$btn.data('orig-html', $btn.html());
			$btn.prop('disabled', true);
			$btn.html('<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Processing...');
		} else {
			const orig = $btn.data('orig-html');
			if (orig) $btn.html(orig);
			$btn.prop('disabled', false);
		}
	}

	// Password visibility toggle
	function attachPasswordToggle($input) {
		if ($input.length === 0) return;
		// Avoid duplicate toggles
		if ($input.data('toggle-bound')) return;
		$input.data('toggle-bound', true);
		const $group = $input.closest('.input-group');
		let $toggleBtn;
		if ($group.length) {
			$toggleBtn = $('<button type="button" class="btn btn-outline-secondary password-toggle" tabindex="-1" aria-label="Toggle password"><i class="fas fa-eye"></i></button>');
			$group.append($toggleBtn);
		} else {
			$toggleBtn = $('<button type="button" class="btn btn-outline-secondary ms-2 password-toggle" tabindex="-1" aria-label="Toggle password"><i class="fas fa-eye"></i></button>');
			$input.after($toggleBtn);
		}
		$toggleBtn.on('click', function () {
			const isPwd = $input.attr('type') === 'password';
			$input.attr('type', isPwd ? 'text' : 'password');
			$(this).find('i').toggleClass('fa-eye fa-eye-slash');
		});
	}

	// LOGIN PAGE ENHANCEMENTS
	if ($('body').hasClass('login-page')) {
		const $form = $('form[method="post"]');
		const $email = $form.find('input[name="Email"], input#Email');
		const $password = $form.find('input[name="Password"], input#Password');
		const $submit = $form.find('.btn-login, button[type="submit"]');

		attachPasswordToggle($password);

		$form.on('submit', function (e) {
			let valid = true;

			// Email validation
			const $emailFeedback = ensureInvalidFeedback($email);
			if (!isValidEmail($email.val() || '')) {
				valid = false;
				$email.addClass('is-invalid');
				$emailFeedback.text('Please enter a valid email address.');
			} else {
				$email.removeClass('is-invalid');
				$emailFeedback.text('');
			}

			// Password non-empty
			const $pwdFeedback = ensureInvalidFeedback($password);
			if (!($password.val() || '').trim()) {
				valid = false;
				$password.addClass('is-invalid');
				$pwdFeedback.text('Password is required.');
			} else {
				$password.removeClass('is-invalid');
				$pwdFeedback.text('');
			}

			if (!valid) {
				e.preventDefault();
				return false;
			}

			// Prevent double submit + show spinner
			setSubmitting($submit, true);
		});
	}

	// CHANGE PASSWORD PAGE ENHANCEMENTS
	if ($('title').text().toLowerCase().indexOf('change password') !== -1) {
		const $form = $('form[method="post"]');
		const $current = $form.find('input[name="CurrentPassword"], #CurrentPassword');
		const $newPwd = $form.find('input[name="NewPassword"], #NewPassword');
		const $confirm = $form.find('input[name="ConfirmPassword"], #ConfirmPassword');
		const $submit = $form.find('button[type="submit"]');

		attachPasswordToggle($current);
		attachPasswordToggle($newPwd);
		attachPasswordToggle($confirm);

		function validateNewPassword() {
			const $feedback = ensureInvalidFeedback($newPwd);
			const value = $newPwd.val() || '';
			if (!meetsPasswordRules(value)) {
				$newPwd.addClass('is-invalid');
				$feedback.text('At least 6 chars with uppercase, lowercase, and a number.');
				return false;
			}
			$newPwd.removeClass('is-invalid');
			$feedback.text('');
			return true;
		}

		function validateConfirmPassword() {
			const $feedback = ensureInvalidFeedback($confirm);
			if (($confirm.val() || '') !== ($newPwd.val() || '')) {
				$confirm.addClass('is-invalid');
				$feedback.text('Passwords do not match.');
				return false;
			}
			$confirm.removeClass('is-invalid');
			$feedback.text('');
			return true;
		}

		$newPwd.on('input blur', validateNewPassword);
		$confirm.on('input blur', validateConfirmPassword);

		$form.on('submit', function (e) {
			let valid = true;

			// Current password required
			const $curFeedback = ensureInvalidFeedback($current);
			if (!($current.val() || '').trim()) {
				valid = false;
				$current.addClass('is-invalid');
				$curFeedback.text('Current password is required.');
			} else {
				$current.removeClass('is-invalid');
				$curFeedback.text('');
			}

			if (!validateNewPassword()) valid = false;
			if (!validateConfirmPassword()) valid = false;

			if (!valid) {
				e.preventDefault();
				return false;
			}

			setSubmitting($submit, true);
		});
	}
});

