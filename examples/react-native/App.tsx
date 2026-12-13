import React, { useState } from 'react';
import { ScrollView, StatusBar, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import {
  AreaChart,
  Accordion,
  Alert,
  Badge,
  BarChart,
  BottomSheet,
  Button,
  Carousel,
  Card,
  createReactNativeTheme,
  DataTable,
  Divider,
  DonutChart,
  FileUploadInput,
  HelperText,
  Indicator,
  Input,
  LineChart,
  MetricCard,
  MarkdownEditor,
  Popover,
  SegmentedButtons,
  SelectCard,
  SideSheet,
  StarRating,
  SteppedProgressBar,
  Stepper,
  ThemeProvider,
  Switch,
  Tag,
  Typography
} from '@qzlcorp/react-native';
import { QrScanner } from '@qzlcorp/react-native/expo/qr-scanner';
import { qzlTokens, reactNativeTokens, type ThemeName } from '@qzlcorp/tokens';

const linkRows = [
  { destination: 'example.com/spring', clicks: 1248 },
  { destination: 'example.com/guide', clicks: 852 }
];

const linkColumns = [
  { key: 'destination', header: 'Destination', render: (row: typeof linkRows[number]) => row.destination, sortValue: (row: typeof linkRows[number]) => row.destination },
  { key: 'clicks', header: 'Clicks', render: (row: typeof linkRows[number]) => row.clicks, sortValue: (row: typeof linkRows[number]) => row.clicks }
];

const chartLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const visitsBySource = [
  { label: 'Direct', values: [180, 220, 205, 260, 242, 190, 215] },
  { label: 'Organic', values: [240, 280, 310, 295, 340, 310, 365] },
  { label: 'Referral', values: [90, 110, 125, 100, 145, 130, 155] }
];

export default function App() {
  const { width } = useWindowDimensions();
  const isNarrow = width < 380;
  const [theme, setTheme] = useState<ThemeName>('light');
  const [projectName, setProjectName] = useState('');
  const [notifications, setNotifications] = useState(true);
  const [message, setMessage] = useState('');
  const [notes, setNotes] = useState('# Campaign notes\n\n- Check the destination\n- Review before sharing');
  const [scannedValue, setScannedValue] = useState('');
  const [slideIndex, setSlideIndex] = useState(0);
  const [density, setDensity] = useState('comfortable');
  const [plan, setPlan] = useState('team');
  const [rating, setRating] = useState(4);
  const [activeStep, setActiveStep] = useState(1);
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
  const [bottomSheetOpen, setBottomSheetOpen] = useState(false);
  const [sideSheetOpen, setSideSheetOpen] = useState(false);
  const colors = createReactNativeTheme(theme, theme === 'light'
    ? {
        primary: qzlTokens.colors.violet[700],
        primarySubtle: qzlTokens.colors.violet[50],
        primaryBorder: qzlTokens.colors.violet[200],
        accent: qzlTokens.colors.violet[500]
      }
    : {
        primary: qzlTokens.colors.violet[400],
        primaryForeground: '#07121d',
        primarySubtle: qzlTokens.colors.violet[900],
        primaryBorder: qzlTokens.colors.violet[700],
        accent: qzlTokens.colors.violet[300]
      });
  const setupSteps = [{ label: 'Profile' }, { label: 'Security' }, { label: 'Review' }];

  return (
    <ThemeProvider theme={colors}>
      <ScrollView contentContainerStyle={[styles.screen, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={theme === 'dark' ? 'light-content' : 'dark-content'} />
      <View style={[styles.header, isNarrow && styles.headerNarrow]}>
        <View>
          <Text style={[styles.eyebrow, { color: colors.primary }]}>QZL DESIGN LIBRARY</Text>
          <Text style={[styles.title, { color: colors.text }]}>React Native foundations</Text>
        </View>
        <Button
          title={theme === 'light' ? 'Dark mode' : 'Light mode'}
          variant="secondary"
          size="sm"
          onPress={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        />
      </View>
      <Card style={styles.card}>
        <View style={styles.cardHeading}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Create a workspace</Text>
          <Badge variant="success">Protected</Badge>
        </View>
        <Text style={[styles.description, { color: colors.textMuted }]}>
          Shared tokens, React Native controls, and accessible interactions.
        </Text>
        <Text style={[styles.label, { color: colors.text }]}>Workspace name</Text>
        <Input
          value={projectName}
          onChangeText={setProjectName}
          placeholder="e.g. Product team"
          accessibilityLabel="Workspace name"
          returnKeyType="done"
        />
        <View style={styles.settingRow}>
          <View style={styles.settingCopy}>
            <Text style={[styles.settingTitle, { color: colors.text }]}>Email updates</Text>
            <Text style={[styles.settingDescription, { color: colors.textMuted }]}>
              {notifications ? 'Updates are on.' : 'Updates are off.'}
            </Text>
          </View>
          <Switch
            checked={notifications}
            onCheckedChange={setNotifications}
            accessibilityLabel="Email updates"
          />
        </View>
        <Button
          title="Create workspace"
          disabled={!projectName.trim()}
          onPress={() => setMessage(`Workspace “${projectName.trim()}” is ready.`)}
        />
        {!!message && <Text accessibilityLiveRegion="polite" style={[styles.message, { color: colors.success }]}>{message}</Text>}
      </Card>
        <Card style={styles.card}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Navigation & reporting</Text>
          <Accordion title="Sharing guidance">
            <Text style={{ color: colors.textMuted }}>Review destinations before you share a link.</Text>
          </Accordion>
          <DataTable
            caption="Shared link performance"
            rows={linkRows}
            columns={linkColumns}
            getRowKey={(row) => row.destination}
          />
          <BarChart
            title="Campaign clicks by channel"
            orientation="vertical"
            data={[
              { label: 'Spring', values: { organic: 1248, referral: 852 } },
              { label: 'Guide', values: { organic: 1004, referral: 612 } },
              { label: 'Launch', values: { organic: 2041, referral: 1084 } }
            ]}
            series={[{ key: 'organic', label: 'Organic' }, { key: 'referral', label: 'Referral' }]}
            formatValue={(value) => value.toLocaleString()}
          />
        </Card>
        <Card style={styles.card}>
          <Typography variant="heading-2">Performance overview</Typography>
          <View style={[styles.metricRow, isNarrow && styles.stackedRow]}>
            <MetricCard label="Monthly visits" value="24.8k" change="+8.2%" trend="positive" comparison="vs. last month" style={{ flex: isNarrow ? undefined : 1 }} />
            <MetricCard label="Conversion rate" value="3.8%" change="+0.6 pp" trend="positive" comparison="vs. last month" style={{ flex: isNarrow ? undefined : 1 }} />
          </View>
          <AreaChart title="Visits by source" labels={chartLabels} series={visitsBySource} stacked />
          <LineChart
            title="Visits and returning visits"
            labels={chartLabels}
            series={[
              { label: 'Visits', values: [510, 610, 640, 655, 720, 630, 735] },
              { label: 'Returning', values: [205, 244, 250, 278, 302, 260, 318] }
            ]}
          />
          <DonutChart
            title="Visitors by device"
            centerLabel="Visitors"
            data={[{ label: 'Desktop', value: 1840 }, { label: 'Mobile', value: 2120 }, { label: 'Tablet', value: 355 }]}
            formatValue={(value) => value.toLocaleString()}
          />
        </Card>
        <Card style={styles.card}>
          <Typography variant="heading-2">More component patterns</Typography>
          <Typography variant="body">Shared patterns adapt to React Native controls and platform accessibility.</Typography>
          <Divider />
          <HelperText>This helper text stays close to the content it describes.</HelperText>
          <Indicator label="All systems operational" status="success" />
          <Tag variant="info">Team workspace</Tag>
          <Carousel
            index={slideIndex}
            onIndexChange={setSlideIndex}
            navigation="arrows"
            pagination="progress"
            slides={[
              <Text key="overview" style={{ color: colors.text }}>Workspace overview</Text>,
              <Text key="sharing" style={{ color: colors.text }}>Sharing preferences</Text>,
              <Text key="security" style={{ color: colors.text }}>Security settings</Text>
            ]}
          />
          <SegmentedButtons
            label="Display density"
            value={density}
            onValueChange={setDensity}
            options={[{ value: 'comfortable', label: 'Comfortable' }, { value: 'compact', label: 'Compact' }]}
          />
          <SelectCard
            label="Workspace plan"
            value={plan}
            onValueChange={setPlan}
            options={[{ value: 'individual', title: 'Individual', description: 'For personal projects' }, { value: 'team', title: 'Team', description: 'For collaboration' }]}
          />
          <StarRating label="Satisfaction" value={rating} onValueChange={setRating} />
          <SteppedProgressBar label="Project setup progress" steps={setupSteps} activeStep={activeStep} />
          <Stepper label="Setup steps" steps={setupSteps} activeStep={activeStep} onStepChange={setActiveStep} />
          <FileUploadInput
            label="Simulate selecting a file"
            onPress={() => setSelectedFiles(['report.pdf'])}
            selectedFiles={selectedFiles}
            helperText="Demo only: connect a native document picker in your app."
          />
          <Popover trigger="What is this?">
            <Text style={{ color: colors.text }}>Popover content stays near the control that explains it.</Text>
          </Popover>
          <View style={[styles.actionRow, isNarrow && styles.stackedRow]}>
            <Button title="Open bottom sheet" variant="secondary" onPress={() => setBottomSheetOpen(true)} />
            <Button title="Open side sheet" variant="secondary" onPress={() => setSideSheetOpen(true)} />
          </View>
          <BottomSheet open={bottomSheetOpen} onOpenChange={setBottomSheetOpen} title="Share link">
            <Text style={{ color: colors.text }}>Choose how you would like to share this link.</Text>
          </BottomSheet>
          <SideSheet open={sideSheetOpen} onOpenChange={setSideSheetOpen} title="Workspace settings">
            <Text style={{ color: colors.text }}>Manage preferences for this workspace.</Text>
          </SideSheet>
        </Card>
        <Card style={styles.card}>
          <Text style={[styles.cardTitle, { color: colors.text }]}>Writing & scanning</Text>
          <MarkdownEditor label="Campaign notes" value={notes} onValueChange={setNotes} preview />
          <QrScanner onScan={setScannedValue} />
          {scannedValue.length > 0 && (
            <Alert variant="info">
              Scanned value (not opened): {scannedValue}
            </Alert>
          )}
        </Card>
        <Text style={[styles.footer, { color: colors.textSoft }]}>React Native · 48 shared components for iOS and Android</Text>
      </ScrollView>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flexGrow: 1, paddingHorizontal: reactNativeTokens.spacing.lg, paddingTop: 64, paddingBottom: 28, gap: reactNativeTokens.spacing.sm },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 25 },
  headerNarrow: { flexDirection: 'column', alignItems: 'stretch' },
  metricRow: { flexDirection: 'row', gap: 10 },
  actionRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  stackedRow: { flexDirection: 'column', alignItems: 'stretch' },
  eyebrow: { marginBottom: 6, fontSize: 10, fontWeight: '700', letterSpacing: 1.1 },
  title: { fontSize: 25, fontWeight: '700', letterSpacing: -0.5 },
  card: { gap: 13 },
  cardHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  cardTitle: { fontSize: 17, fontWeight: '700' },
  description: { marginBottom: 4, fontSize: 13, lineHeight: 19 },
  label: { fontSize: 12, fontWeight: '600' },
  settingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, paddingVertical: 8 },
  settingCopy: { flex: 1, gap: 3 },
  settingTitle: { fontSize: 12, fontWeight: '600' },
  settingDescription: { fontSize: 11 },
  message: { fontSize: 12, fontWeight: '600' },
  footer: { marginTop: 18, fontSize: 10, textAlign: 'center' }
});
