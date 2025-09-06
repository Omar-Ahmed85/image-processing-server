export default {
	spec_dir: 'src',
	spec_files: ['tests/**/*[sS]pec.ts'],
	helpers: ['tests/helpers/reporter.ts'],
	env: {
		stopSpecOnExpectationFailure: false,
		random: true,
		forbidDuplicateNames: true
	},
};
