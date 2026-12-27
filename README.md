This is source for a Ruby on Rails (Rails) web application that acts as a
trial platform for preference aggregation using the Davenport algorithm
for finding Kemeny orders.

The application was begun at the end of 2010,
abandoned, and picked-up again at the end of May, 2019.

## Development

- You will need mySQL.
  - On MacOS with Homebrew, `brew install mysql`
  - run it with `/opt/homebrew/opt/mysql/bin/mysqld_safe --datadir\=/opt/homebrew/var/mysql`
- You will need to have the Davenport library installed.
  - See https://github.com/wbreeze/davenport
- Clone the repository with `git clone https://github.com/wbreeze/socelect.git`.
- Change to the repository directory: `cd socelect`
- Install the Ruby programming environment at the level indicated in the
  file, `.ruby-version`. One way is to use
  [the Ruby environment manager (rbenv)][rbenv].
- Run `bundle install`
- Install Node.js 24 with npm. Run `npm ci`, then `npm run build` before
  starting Rails or running tests that render the views.
- Start the Rails server for development: `rails server --environment=development`
- Visit the [locally hosted development site][rdev] to try the app locally

[rbenv]: https://github.com/rbenv/rbenv#installation
[rdev]: http://localhost:3000

### JavaScript

Run `npm run watch` in a second terminal while developing. It builds once,
then rebuilds when you edit `src/`. Refresh the Rails page after webpack
finishes. On the new question page, both the opening and deadline times
should have editable inputs.

Both `npm run build` and `npm run watch` bundle `src/index.js` into
`app/assets/javascripts/parceled/main.js`. Sprockets includes it in
`application.js`. The generated files stay out of version control.
Run `npm ci` again when the lockfile changes.

For the standalone demo, run `npm run serve` and open the local URL printed
by webpack. The demo server keeps its bundle in memory.

The production build host also needs Node.js and npm. The Rails
`assets:precompile` task runs `npm ci --include=dev` and `npm run build`
before Sprockets fingerprints the assets.

### Delayed-job

For testing the queueing and delayed processing in development, use the
command `delayed_job --pool=result_state:1 --pool=result_compute:2 start`.
The Capistrano deploy for production is set-up to run the same.

The result_state queue should have only one worker, because it is used to
serialize the state changes. There can be as many workers as you like on
the result_compute queue.
