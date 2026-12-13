import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { fireEvent, render, screen } from '@testing-library/react-native';
import {
  Accordion,
  Alert,
  Avatar,
  Badge,
  BarChart,
  BottomSheet,
  Breadcrumbs,
  Button,
  Card,
  Carousel,
  Checkbox,
  DataTable,
  Divider,
  Dialog,
  DropdownMenu,
  FileUploadInput,
  HelperText,
  Indicator,
  IconButton,
  Input,
  MarkdownEditor,
  NavigationMenu,
  Pagination,
  Pips,
  Popover,
  Progress,
  RadioGroup,
  Select,
  SelectCard,
  SegmentedButtons,
  Skeleton,
  SideSheet,
  Slider,
  StarRating,
  SteppedProgressBar,
  Stepper,
  Spinner,
  Switch,
  Tag,
  Tabs,
  Textarea,
  Toast,
  Tooltip,
  Typography,
  ThemeProvider,
  createReactNativeTheme
} from '@qzlcorp/react-native';

describe('React Native components', () => {
  it('forwards refs from Button and IconButton to their pressables', () => {
    const buttonRef = React.createRef<React.ComponentRef<typeof Pressable>>();
    const iconButtonRef = React.createRef<React.ComponentRef<typeof Pressable>>();
    render(
      <>
        <Button ref={buttonRef} title="Save" />
        <IconButton ref={iconButtonRef} label="Close">×</IconButton>
      </>
    );

    expect(buttonRef.current).not.toBeNull();
    expect(iconButtonRef.current).not.toBeNull();
  });

  it('supports a larger icon button target while retaining the default dimensions', () => {
    render(
      <>
        <IconButton label="Default action">•</IconButton>
        <IconButton label="Large action" size="lg">•</IconButton>
      </>
    );

    expect(StyleSheet.flatten(screen.getByRole('button', { name: 'Default action' }).props.style)).toMatchObject({
      width: 40,
      height: 40
    });
    expect(StyleSheet.flatten(screen.getByRole('button', { name: 'Large action' }).props.style)).toMatchObject({
      width: 48,
      height: 48
    });
  });

  it('inherits custom semantic colors and numeric tokens while allowing a component override', () => {
    const palette = createReactNativeTheme('dark', { primary: '#965eff' });
    render(
      <ThemeProvider theme={palette}>
        <Button title="Inherited accent" />
        <Button title="Explicit light" theme="light" />
        <Slider label="Accent volume" value={50} onValueChange={() => {}} />
      </ThemeProvider>
    );

    expect(StyleSheet.flatten(screen.getByRole('button', { name: 'Inherited accent' }).props.style)).toMatchObject({
      backgroundColor: '#965eff'
    });
    expect(StyleSheet.flatten(screen.getByRole('button', { name: 'Explicit light' }).props.style)).toMatchObject({
      backgroundColor: '#1b61f2'
    });
    expect(screen.getByLabelText('Accent volume').props.minimumTrackTintColor).toBe('#965eff');
  });

  it('exposes an accessible action and disabled state', () => {
    const onPress = jest.fn();
    render(<Button title="Continue" onPress={onPress} />);
    fireEvent.press(screen.getByRole('button', { name: 'Continue' }));
    expect(onPress).toHaveBeenCalledTimes(1);

    render(<Button title="Unavailable" disabled />);
    expect(screen.getByRole('button', { name: 'Unavailable' })).toBeDisabled();
  });

  it('announces and toggles an accordion', () => {
    const onPress = jest.fn();
    const onOpenChange = jest.fn();
    render(<Accordion title="Details" onPress={onPress} onOpenChange={onOpenChange}>Extra details</Accordion>);
    const trigger = screen.getByRole('button', { name: 'Details' });
    expect(trigger.props.accessibilityState).toEqual({ expanded: false });
    fireEvent.press(trigger);
    expect(screen.getByRole('button', { name: 'Details' }).props.accessibilityState).toEqual({ expanded: true });
    expect(screen.getByText('Extra details')).toBeOnTheScreen();
    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('updates controlled checkbox and switch values while preserving press callbacks', () => {
    const onCheckedChange = jest.fn();
    const onPress = jest.fn();
    const onSwitchChange = jest.fn();
    render(
      <>
        <Checkbox checked={false} label="Remember me" onCheckedChange={onCheckedChange} onPress={onPress} />
        <Switch checked={false} accessibilityLabel="Email alerts" onCheckedChange={onSwitchChange} />
      </>
    );

    fireEvent.press(screen.getByRole('checkbox', { name: 'Remember me' }));
    fireEvent(screen.getByRole('switch', { name: 'Email alerts' }), 'valueChange', true);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(onSwitchChange).toHaveBeenCalledWith(true);
  });

  it('changes tab and select values using accessible controls', () => {
    const onTabChange = jest.fn();
    const onSelectChange = jest.fn();
    render(
      <>
        <Tabs
          items={[{ value: 'overview', label: 'Overview' }, { value: 'security', label: 'Security' }]}
          value="overview"
          onValueChange={onTabChange}
        />
        <Select
          label="Workspace role"
          options={[{ value: 'viewer', label: 'Viewer' }, { value: 'editor', label: 'Editor' }]}
          value="viewer"
          onValueChange={onSelectChange}
        />
      </>
    );

    fireEvent.press(screen.getByRole('tab', { name: 'Security' }));
    fireEvent.press(screen.getByRole('combobox', { name: 'Workspace role' }));
    fireEvent.press(screen.getByRole('radio', { name: 'Editor' }));
    expect(onTabChange).toHaveBeenCalledWith('security');
    expect(onSelectChange).toHaveBeenCalledWith('editor');
  });

  it('updates a controlled radio group', () => {
    const onValueChange = jest.fn();
    render(
      <RadioGroup
        label="Link access"
        value="private"
        onValueChange={onValueChange}
        options={[{ value: 'private', label: 'Private' }, { value: 'public', label: 'Public' }]}
      />
    );
    fireEvent.press(screen.getByRole('radio', { name: 'Public' }));
    expect(onValueChange).toHaveBeenCalledWith('public');
  });

  it('sorts a table and keeps cell renderers single-pass', () => {
    const renderName = jest.fn((row: { name: string; count: number }) => row.name);
    const columns = [
      { key: 'name', header: 'Name', render: renderName },
      { key: 'count', header: 'Count', render: (row: { name: string; count: number }) => row.count, sortValue: (row: { name: string; count: number }) => row.count }
    ];
    render(
      <DataTable
        caption="Project counts"
        columns={columns}
        rows={[{ name: 'Ten', count: 10 }, { name: 'Two', count: 2 }]}
        getRowKey={(row) => row.name}
      />
    );
    expect(renderName).toHaveBeenCalledTimes(2);
    fireEvent.press(screen.getByRole('button', { name: 'Sort by Count' }));
    expect(screen.getAllByText('Two').length).toBeGreaterThan(0);
  });

  it('supports touch-friendly navigation, menus, and pagination', () => {
    const onNavigate = jest.fn();
    const onSelect = jest.fn();
    const onPageChange = jest.fn();
    const onMore = jest.fn();
    render(
      <>
        <Breadcrumbs items={[{ label: 'Overview', onPress: onNavigate }, { label: 'Settings' }]} />
        <NavigationMenu
          label="Account navigation"
          items={[{ label: 'Dashboard', onPress: onNavigate, current: true }, { label: 'Billing', onPress: onNavigate }]}
        />
        <DropdownMenu label="Actions" items={[{ label: 'Export', onSelect }]} />
        <Pagination page={1} pageCount={3} onPageChange={onPageChange} />
        <IconButton label="More options" onPress={onMore}>•••</IconButton>
      </>
    );

    fireEvent.press(screen.getByRole('link', { name: 'Overview' }));
    fireEvent.press(screen.getByRole('button', { name: 'Billing' }));
    fireEvent.press(screen.getByRole('button', { name: /Actions/ }));
    fireEvent.press(screen.getByRole('button', { name: 'Export' }));
    fireEvent.press(screen.getByRole('button', { name: 'Next page' }));
    fireEvent.press(screen.getByRole('button', { name: 'More options' }));

    expect(onNavigate).toHaveBeenCalledTimes(2);
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onPageChange).toHaveBeenCalledWith(2);
    expect(onMore).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'Dashboard' }).props.accessibilityState.selected).toBe(true);
  });

  it('renders labeled status, chart, progress, and loading components', () => {
    render(
      <>
        <Alert variant="danger">Payment failed</Alert>
        <Avatar name="Avery Stone" />
        <Badge variant="success">Verified</Badge>
        <BarChart title="Weekly visits" data={[{ label: 'Monday', value: 12 }]} formatValue={(value) => `${value} visits`} />
        <Card><Text>Workspace summary</Text></Card>
        <Progress value={65} label="Upload progress" />
        <Spinner label="Loading workspace" />
      </>
    );

    expect(screen.getByText('Payment failed')).toBeOnTheScreen();
    expect(screen.getByRole('image', { name: 'Avery Stone' })).toBeOnTheScreen();
    expect(screen.getByText('Verified')).toBeOnTheScreen();
    expect(screen.getByText('12 visits')).toBeOnTheScreen();
    expect(screen.getByText('Workspace summary')).toBeOnTheScreen();
    expect(screen.getByRole('progressbar', { name: 'Upload progress' })).toBeOnTheScreen();
    expect(screen.getByLabelText('Loading workspace')).toBeOnTheScreen();
  });

  it('hides skeleton placeholders from screen readers', () => {
    const { toJSON } = render(<Skeleton />);
    expect(toJSON()).toMatchObject({ props: { accessibilityElementsHidden: true, importantForAccessibility: 'no-hide-descendants' } });
  });

  it('uses native modal, help, text entry, and slider interactions', () => {
    const onOpenChange = jest.fn();
    const onNameChange = jest.fn();
    const onNotesChange = jest.fn();
    const onValueChange = jest.fn();
    render(
      <>
        <Dialog open onOpenChange={onOpenChange} title="Delete workspace" description="This cannot be undone.">
          <Text>Confirm deletion</Text>
        </Dialog>
        <Tooltip content="A strong passphrase protects your workspace."><Text>Passphrase</Text></Tooltip>
        <Input accessibilityLabel="Workspace name" onChangeText={onNameChange} />
        <Textarea accessibilityLabel="Notes" onChangeText={onNotesChange} />
        <Slider label="Volume" value={50} onValueChange={onValueChange} min={0} max={100} />
      </>
    );

    fireEvent.press(screen.getByRole('button', { name: 'Close dialog' }));
    fireEvent.press(screen.getByRole('button', { name: 'Show help' }));
    fireEvent.changeText(screen.getByLabelText('Workspace name'), 'QZL');
    fireEvent.changeText(screen.getByLabelText('Notes'), 'Review before publishing');
    fireEvent(screen.getByLabelText('Volume'), 'valueChange', 70);

    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(screen.getByText('A strong passphrase protects your workspace.')).toBeOnTheScreen();
    expect(onNameChange).toHaveBeenCalledWith('QZL');
    expect(onNotesChange).toHaveBeenCalledWith('Review before publishing');
    expect(onValueChange).toHaveBeenCalledWith(70);
  });

  it('preserves avatar fallback when a custom image error handler is supplied', () => {
    const onError = jest.fn();
    render(<Avatar name="Taylor Swift" uri="https://example.test/avatar.png" testID="avatar-image" onError={onError} />);
    fireEvent(screen.getByTestId('avatar-image'), 'error', { nativeEvent: { error: 'unavailable' } });

    expect(onError).toHaveBeenCalledTimes(1);
    expect(screen.getByText('TS')).toBeOnTheScreen();
  });

  it('keeps Markdown preview content as text and exposes dismissible urgent notifications', () => {
    render(<MarkdownEditor label="Notes" value="<script>alert(1)</script>" onValueChange={() => {}} preview />);
    expect(screen.getByText('<script>alert(1)</script>')).toBeOnTheScreen();

    const onDismiss = jest.fn();
    render(<Toast title="Could not save" variant="danger" onDismiss={onDismiss} />);
    expect(screen.getByText('Could not save')).toBeOnTheScreen();
    fireEvent.press(screen.getByRole('button', { name: 'Dismiss notification' }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it('renders semantic text, status, divider, helper, and removable tag primitives', () => {
    const onRemove = jest.fn();
    render(
      <>
        <Divider />
        <HelperText error>Choose a workspace name.</HelperText>
        <Indicator status="success" label="All systems operational" />
        <Tag onRemove={onRemove}>Draft</Tag>
        <Typography variant="heading-2">Account settings</Typography>
      </>
    );

    expect(screen.getByText('Choose a workspace name.')).toBeOnTheScreen();
    expect(screen.getByLabelText('All systems operational')).toBeOnTheScreen();
    fireEvent.press(screen.getByRole('button', { name: 'Remove tag' }));
    expect(onRemove).toHaveBeenCalledTimes(1);
    expect(screen.getByText('Account settings')).toBeOnTheScreen();
  });

  it('supports carousel pips, segmented buttons, selectable cards, and star ratings', () => {
    const onCarouselChange = jest.fn();
    const onSegmentChange = jest.fn();
    const onCardChange = jest.fn();
    const onRatingChange = jest.fn();
    render(
      <>
        <Carousel slides={[<Text key="one">Slide one</Text>, <Text key="two">Slide two</Text>]} onIndexChange={onCarouselChange} />
        <Pips count={3} index={0} label="Choose page" onIndexChange={onCarouselChange} />
        <SegmentedButtons label="Display density" options={[{ value: 'comfortable', label: 'Comfortable' }, { value: 'compact', label: 'Compact' }]} value="comfortable" onValueChange={onSegmentChange} />
        <SelectCard label="Workspace plan" options={[{ value: 'team', title: 'Team', description: 'For collaboration' }]} value="" onValueChange={onCardChange} />
        <StarRating label="Satisfaction" value={3} onValueChange={onRatingChange} />
      </>
    );

    fireEvent.press(screen.getByRole('button', { name: 'Next slide' }));
    fireEvent.press(screen.getByRole('button', { name: 'Choose page 3' }));
    fireEvent.press(screen.getByRole('radio', { name: 'Compact' }));
    fireEvent.press(screen.getByRole('radio', { name: 'Team. For collaboration' }));
    fireEvent.press(screen.getByRole('radio', { name: '5 of 5 stars' }));

    expect(screen.getByText('Slide two')).toBeOnTheScreen();
    expect(onCarouselChange).toHaveBeenCalledWith(1);
    expect(onCarouselChange).toHaveBeenCalledWith(2);
    expect(onSegmentChange).toHaveBeenCalledWith('compact');
    expect(onCardChange).toHaveBeenCalledWith('team');
    expect(onRatingChange).toHaveBeenCalledWith(5);
  });

  it('configures carousel arrow navigation, progress, overlay placement, and looping', () => {
    render(
      <Carousel
        defaultIndex={2}
        loop
        navigation="arrows"
        navigationPlacement="overlay"
        pagination="progress"
        slides={[
          <Text key="one">Slide one</Text>,
          <Text key="two">Slide two</Text>,
          <Text key="three">Slide three</Text>
        ]}
      />
    );

    expect(StyleSheet.flatten(screen.getByLabelText('Slide 3 of 3').props.style)).toMatchObject({
      paddingHorizontal: 52
    });
    expect(screen.getByRole('progressbar', { name: 'Slide progress' }).props.accessibilityValue).toEqual({ min: 1, max: 3, now: 3 });
    expect(screen.getByRole('button', { name: 'Next slide' })).toBeEnabled();
    fireEvent.press(screen.getByRole('button', { name: 'Next slide' }));
    expect(screen.getByText('Slide one')).toBeOnTheScreen();
    fireEvent.press(screen.getByRole('button', { name: 'Previous slide' }));
    expect(screen.getByText('Slide three')).toBeOnTheScreen();
  });

  it('reserves slide content space for built-in text controls in overlay placement', () => {
    render(
      <Carousel
        navigation="text"
        navigationPlacement="overlay"
        slides={[<Text key="one">Slide one</Text>, <Text key="two">Slide two</Text>]}
      />
    );

    expect(StyleSheet.flatten(screen.getByLabelText('Slide 1 of 2').props.style)).toMatchObject({
      paddingStart: 92,
      paddingEnd: 68
    });
  });

  it('uses custom labels for built-in carousel navigation text and accessible names', () => {
    render(
      <Carousel
        previousLabel="Back"
        nextLabel="Continue"
        slides={[<Text key="one">Slide one</Text>, <Text key="two">Slide two</Text>]}
      />
    );

    expect(screen.getByRole('button', { name: 'Back' })).toHaveTextContent('Back');
    expect(screen.getByRole('button', { name: 'Continue' })).toHaveTextContent('Continue');
  });

  it('uses custom carousel navigation and pagination renderers', () => {
    render(
      <Carousel
        renderNavigation={({ next }) => (
          <Pressable accessibilityRole="button" accessibilityLabel="Custom next" onPress={next}>
            <Text>Continue</Text>
          </Pressable>
        )}
        renderPagination={({ goTo, slideCount }) => (
          <Pressable accessibilityRole="button" accessibilityLabel="Custom last" onPress={() => goTo(slideCount - 1)}>
            <Text>Last slide</Text>
          </Pressable>
        )}
        slides={[
          <Text key="one">Slide one</Text>,
          <Text key="two">Slide two</Text>,
          <Text key="three">Slide three</Text>
        ]}
      />
    );

    fireEvent.press(screen.getByRole('button', { name: 'Custom next' }));
    expect(screen.getByText('Slide two')).toBeOnTheScreen();
    fireEvent.press(screen.getByRole('button', { name: 'Custom last' }));
    expect(screen.getByText('Slide three')).toBeOnTheScreen();
    expect(screen.queryByRole('button', { name: 'Next slide' })).not.toBeOnTheScreen();
    expect(screen.queryByRole('button', { name: 'Choose slide 1' })).not.toBeOnTheScreen();
  });

  it('rejects invalid custom slide indexes while keeping unavailable boundary actions safe', () => {
    let goTo: ((index: number) => void) | undefined;
    let previous: (() => void) | undefined;
    render(
      <Carousel
        renderNavigation={(controls) => {
          goTo = controls.goTo;
          previous = controls.previous;
          return null;
        }}
        slides={[<Text key="one">Slide one</Text>, <Text key="two">Slide two</Text>]}
      />
    );

    expect(() => goTo?.(2)).toThrow(RangeError);
    expect(() => previous?.()).not.toThrow();
  });

  it('advances steps and exposes upload and popover actions', () => {
    const onStepChange = jest.fn();
    const onFilesPress = jest.fn();
    render(
      <>
        <SteppedProgressBar label="Setup progress" activeStep={1} steps={[{ label: 'Profile' }, { label: 'Security' }]} />
        <Stepper label="Setup" activeStep={1} steps={[{ label: 'Profile' }, { label: 'Security' }, { label: 'Review' }]} onStepChange={onStepChange} />
        <Popover trigger="Learn more"><Text>Details stay close to the control.</Text></Popover>
        <FileUploadInput label="Attach documents" onPress={onFilesPress} selectedFiles={['report.pdf']} helperText="Choose a file." />
      </>
    );

    fireEvent.press(screen.getByRole('button', { name: 'Continue' }));
    fireEvent.press(screen.getByRole('button', { name: 'Learn more' }));
    fireEvent.press(screen.getByRole('button', { name: 'Attach documents' }));

    expect(onStepChange).toHaveBeenCalledWith(2);
    expect(screen.getByText('Details stay close to the control.')).toBeOnTheScreen();
    expect(onFilesPress).toHaveBeenCalledTimes(1);
    expect(screen.getByText('report.pdf')).toBeOnTheScreen();
  });

  it('uses custom labels for Stepper navigation controls', () => {
    const onStepChange = jest.fn();
    render(
      <Stepper
        steps={[{ label: 'Profile' }, { label: 'Security' }, { label: 'Review' }]}
        activeStep={1}
        onStepChange={onStepChange}
        backLabel="Previous"
        continueLabel="Next"
      />
    );

    fireEvent.press(screen.getByRole('button', { name: 'Previous' }));
    fireEvent.press(screen.getByRole('button', { name: 'Next' }));
    expect(onStepChange).toHaveBeenNthCalledWith(1, 0);
    expect(onStepChange).toHaveBeenNthCalledWith(2, 2);
  });

  it('renders bottom and side sheets as dismissible native modals', () => {
    const onBottomSheetChange = jest.fn();
    render(
      <>
        <BottomSheet open onOpenChange={onBottomSheetChange} title="Share link"><Text>Share options</Text></BottomSheet>
        <SideSheet open={false} onOpenChange={() => {}} title="Settings"><Text>Settings options</Text></SideSheet>
      </>
    );

    fireEvent.press(screen.getByRole('button', { name: 'Close Share link' }));
    expect(onBottomSheetChange).toHaveBeenCalledWith(false);
    expect(screen.getByText('Share options')).toBeOnTheScreen();
  });
});
