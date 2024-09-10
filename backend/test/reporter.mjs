import { DefaultReporter } from '@jest/reporters';

// Hide console logging for passing tests and show it for failures
// https://github.com/jestjs/jest/issues/4156#issuecomment-757376195

class Reporter extends DefaultReporter {
  constructor() {
    super(...arguments);
  }

  printTestFileHeader(_testPath, config, result) {
    const console = result.console;

    if (result.numFailingTests === 0 && !result.testExecError) {
      result.console = null;
    }

    super.printTestFileHeader(...arguments);

    result.console = console;
  }
}

export default Reporter;
