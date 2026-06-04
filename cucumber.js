const path = require('path');

module.exports = {
    default: {
        format: [
            'json:./target/reports/cucumber-report.json',
        ],
        formatOptions: {
            snippetInterface: 'async-await'
        },
        paths: [
            'tests/featurefile/*.feature'
        ],
        dryRun: false,
        import: [
            'tests/stepdefinition/*.js',
            'setup/assertions.js',
            'setup/hooks.js'
        ]
    }
};