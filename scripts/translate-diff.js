import { execSync } from 'child_process';
import * as deepl from 'deepl-node';

const deeplClient = new deepl.DeepLClient(process.env.DEEPL_API_KEY);

const GIT_INSERTION_REGEX = /^\+/;
const KEY_VALUE_REGEX = /".*"/;

const WRITE_ACTIONS = {
  INSERT: 'insert',
  DELETE: 'delete',
};

async function translateText(text, lang) {
  if (typeof text !== 'string') {
    return;
  }
  console.log({ text });

  const response = await deeplClient.translateText(text, 'en', lang);
  console.log({ response });

  try {
    return response.text;
  } catch {
    return '';
  }
}

async function getTranslationFileDiff() {
  // view the diff of changed lines in the English translations
  const diff = execSync('git diff ./frontend/translations/een.json').toString('utf8');
  console.log({ diff });

  // seperates the diff into hunks
  const hunks = diff.split('@@ -');
  // the first item contains irrelevant information on the file and commits
  const relevantDiff = hunks.slice(1, hunks.length);

  return relevantDiff;
}

function parseDiff(diff) {
  return diff.map(line => {
    const [lineNumbers, changedLines] = line.split(' @@');
    const linesToChange = changedLines.trim().split('\n');

    const startLine = lineNumbers.replace(/.*\+/g, '').split(',')[0];

    return linesToChange.map(line => ({
      action: GIT_INSERTION_REGEX.test(line) ? WRITE_ACTIONS.INSERT : WRITE_ACTIONS.DELETE,
      line: line.replace(/\+|-/g, '').trim(),
      lineNumber: startLine,
    }));
  });
}

function isKeyValueString(string) {
  const keyValue = string.split(':');
  return keyValue.length === 2 && keyValue.every(s => KEY_VALUE_REGEX.test(s));
}

async function getTranslatedKeyValueString(string, lang) {
  const [key, value] = string.replace(/"/g, '').split(':');

  const shouldAppendComma = value.includes(',');
  const parsedValue = value.trim().replace(',', '');
  const translatedValue = await translateText(parsedValue, lang);

  return `"${key}": "${translatedValue}"${shouldAppendComma ? ',' : ''}`;
}

async function getTranslations(parsedDiff, lang) {
  return Promise.all(
    parsedDiff.map(
      async lines =>
        await Promise.all(
          lines.map(async ({ line, ...rest }) => {
            const shouldTranslateValue = isKeyValueString(line);
            const lineReplacement = shouldTranslateValue
              ? await getTranslatedKeyValueString(line, lang)
              : line;

            return {
              line: lineReplacement,
              ...rest,
            };
          }),
        ),
    ),
  );
}

function escape(string) {
  return string.replace(/'/g, '\\x27');
}

function modifyFile(actions, lang) {
  return Promise.all(
    actions.map(
      async action =>
        await Promise.all(
          action.reverse().map(async ({ line, action, lineNumber }) => {
            const escapedLine = escape(line);

            if (action === WRITE_ACTIONS.INSERT) {
              return await execSync(
                `sed -i '${lineNumber}i ${escapedLine}' ./frontend/translations/${lang}.json`,
              );
            } else {
              return execSync(
                `sed -i '${lineNumber}bm;b;:m;s/${escapedLine}//' ./frontend/translations/${lang}.json`,
              );
            }
          }),
        ),
    ),
  );
}

getTranslationFileDiff()
  .then(parseDiff)
  .then(parsedDiff => {
    console.log({ parsedDiff });

    ['fr', 'de'].forEach(lang => {
      getTranslations(parsedDiff, lang)
        .then(actions => modifyFile(actions, lang))
        .then(buffers => console.log(`Translated ${buffers.length} new keys`));
    });
  });
