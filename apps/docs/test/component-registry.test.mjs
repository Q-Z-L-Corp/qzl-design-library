import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import test from 'node:test';

const docsDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repositoryRoot = path.resolve(docsDirectory, '../..');
const registry = JSON.parse(await readFile(path.join(docsDirectory, 'app/generated/component-registry.json'), 'utf8'));

test('registry covers catalog exports and stays synchronized with package versions', async () => {
  const webPackage = JSON.parse(await readFile(path.join(repositoryRoot, 'packages/react/package.json'), 'utf8'));
  const nativePackage = JSON.parse(await readFile(path.join(repositoryRoot, 'packages/react-native/package.json'), 'utf8'));
  const generatedPublicApi = await readFile(path.join(docsDirectory, 'app/generated/public-api-docs.ts'), 'utf8');
  assert.equal(registry.packages.web.componentCount, registry.components.filter((component) => component.platforms.web).length);
  assert.equal(registry.packages.native.componentCount, registry.components.filter((component) => component.platforms.native).length);
  assert.equal(Object.hasOwn(registry, 'generatedAt'), false);
  assert.equal(registry.packages.web.version, webPackage.version);
  assert.equal(registry.packages.native.version, nativePackage.version);
  assert.ok(registry.components.some((component) => component.name === 'LinkButton' && component.platforms.web));
  const docsApp = await readFile(path.join(docsDirectory, 'app/docs-app.tsx'), 'utf8');
  assert.match(docsApp, /componentRegistry\.packages\.web\.componentCount/);
  assert.match(docsApp, /componentRegistry\.packages\.native\.componentCount/);
  assert.ok(!registry.components.some((component) => component.name === 'ThemeProvider'));
  assert.deepEqual(registry.packages.optionalNativeComponents, [{ name: 'QrScanner', optionalDependencies: ['expo-camera'] }]);
  assert.ok(registry.components.find((component) => component.name === 'QrScanner').platforms.nativeOptional);
  assert.doesNotMatch(JSON.stringify(registry), /import\(["'](?:\/|[A-Za-z]:[\\/])/);
  assert.doesNotMatch(generatedPublicApi, /import\(["'](?:\/|[A-Za-z]:[\\/])/);
});

test('component records contain platform-specific APIs, examples, and defaults from declarations', () => {
  for (const component of registry.components) {
    assert.ok(component.description, `${component.name} has an overview`);
    assert.ok(component.category, `${component.name} has a category`);
    assert.ok(component.status, `${component.name} has a status`);
    assert.ok(component.platforms.web || component.platforms.native || component.platforms.nativeOptional, `${component.name} has a platform`);
    if (component.platforms.web) {
      assert.ok(component.examples.customization?.web, `${component.name} has a web customization example`);
    }
    if (component.platforms.native || component.platforms.nativeOptional) {
      assert.ok(component.examples.customization?.native, `${component.name} has a native customization example`);
    }

    for (const [platform, api] of Object.entries(component.platforms)) {
      if (!api) continue;
      assert.ok(component.examples[platform === 'nativeOptional' ? 'native' : platform], `${component.name} has a ${platform} example`);
      assert.ok(api.sourcePath.startsWith(`packages/${platform === 'web' ? 'react' : 'react-native'}/src/`));
      assert.ok(Array.isArray(api.examples), `${component.name} has extracted ${platform} JSDoc examples`);
      assert.ok(api.examples.length > 0, `${component.name} has at least one source-authored ${platform} example`);
      assert.equal(new Set(api.props.map((property) => property.name)).size, api.props.length, `${component.name} has unique ${platform} prop names`);
      for (const property of api.props) {
        assert.equal(typeof property.type, 'string', `${component.name}.${property.name} has a TypeScript type`);
        assert.equal(typeof property.required, 'boolean', `${component.name}.${property.name} has requiredness`);
        assert.ok(Array.isArray(property.allowedValues), `${component.name}.${property.name} lists allowed values`);
      }
    }
  }
});

test('API extraction includes QZL-defined inherited props and literal unions', () => {
  const stepper = registry.components.find((component) => component.name === 'Stepper');
  const nativeStepperProps = stepper.platforms.native.props.map((property) => property.name);
  assert.ok(nativeStepperProps.includes('steps'));
  assert.ok(nativeStepperProps.includes('activeStep'));

  const button = registry.components.find((component) => component.name === 'Button');
  const variant = button.platforms.web.props.find((property) => property.name === 'variant');
  assert.deepEqual(variant.allowedValues, ['primary', 'secondary', 'ghost', 'danger']);
  assert.ok(variant.relatedTypes.some((type) => type.name === 'ButtonVariant'));

  const nativeButtonStyle = registry.components
    .find((component) => component.name === 'Button')
    .platforms.native.props.find((property) => property.name === 'style');
  assert.deepEqual(nativeButtonStyle.allowedValues, []);
  assert.deepEqual(nativeButtonStyle.relatedTypes, []);

  const linkButton = registry.components.find((component) => component.name === 'LinkButton');
  assert.ok(linkButton.platforms.web.props.find((property) => property.name === 'href').required);
  assert.match(linkButton.examples.web, /<LinkButton href="\/example">/);
});

test('every advertised interactive preview has a component renderer', async () => {
  const source = await readFile(path.join(docsDirectory, 'app/component-documentation.tsx'), 'utf8');
  const advertised = registry.components.filter((component) => component.preview);
  assert.equal(advertised.length, registry.components.length);
  const missing = advertised.filter((component) => !source.includes(`case '${component.name}':`));
  assert.deepEqual(missing.map((component) => component.name), []);
});

test('breadcrumb preview links point to routes handled by the docs app', async () => {
  const componentSource = await readFile(path.join(docsDirectory, 'app/component-documentation.tsx'), 'utf8');
  const docsAppSource = await readFile(path.join(docsDirectory, 'app/docs-app.tsx'), 'utf8');
  const routes = [...docsAppSource.matchAll(/\bid: '([^']+)'/g)].map((match) => match[1]);

  assert.match(componentSource, /label: 'Home', href: '#overview'/);
  assert.match(componentSource, /label: 'Components', href: '#catalog'/);
  assert.ok(routes.includes('overview'), 'the Home breadcrumb route is handled');
  assert.ok(routes.includes('catalog'), 'the Components breadcrumb route is handled');
});

test('StarRating playground keeps its preview value within the declared maximum', async () => {
  const source = await readFile(path.join(docsDirectory, 'app/component-documentation.tsx'), 'utf8');
  const initialRating = Number(source.match(/\brating:\s*(\d+)/)?.[1]);
  const maxProperty = registry.components
    .find((component) => component.name === 'StarRating')
    .platforms.web.props.find((property) => property.name === 'max');
  const maxRating = Number(maxProperty.defaultValue);

  assert.ok(Number.isInteger(initialRating));
  assert.ok(initialRating <= maxRating);
  assert.match(source, /value=\{state\.rating\} max=\{5\} allowClear onValueChange=\{\(value\) => update\('rating', value\)\}/);
});

test('coverage report distinguishes generated API data from unverified guidance', async () => {
  const report = await readFile(path.join(docsDirectory, 'docs-coverage.md'), 'utf8');
  assert.match(report, /^\| Component \| Web \| React Native \| Overview/m);
  assert.match(report, /\| Button \| Yes \| Yes \| ✓ \| ✓ \| ✓ \| ✓ \| ✓ \| ✓ \| — \| — \|/);
  assert.match(report, /A dash means that coverage is not yet authored or verified/);
  const componentRows = report.split('\n').filter((line) => /^\| [A-Z][A-Za-z]+ \|/.test(line) && !line.startsWith('| Component |'));
  assert.equal(componentRows.length, registry.components.length);
});

