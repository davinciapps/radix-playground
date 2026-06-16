import { useState } from 'react'
import {
  Theme,
  Box,
  Flex,
  Grid,
  Text,
  Heading,
  Button,
  IconButton,
  Badge,
  Avatar,
  Card,
  Separator,
  TextField,
  TextArea,
  Select,
  Checkbox,
  RadioGroup,
  Switch,
  Slider,
  Progress,
  Spinner,
  Callout,
  Code,
  Blockquote,
  Link,
  Kbd,
  Quote,
  Table,
  DataList,
  SegmentedControl,
  Tabs,
  Dialog,
  AlertDialog,
  Popover,
  Tooltip,
  DropdownMenu,
  ContextMenu,
  HoverCard,
  ScrollArea,
  Inset,
  AspectRatio,
  Container,
} from '@radix-ui/themes'
import {
  MagnifyingGlassIcon,
  BellIcon,
  PersonIcon,
  GearIcon,
  PlusIcon,
  StarFilledIcon,
  HeartIcon,
  Share1Icon,
  BookmarkIcon,
  ArrowRightIcon,
  CheckIcon,
  Cross2Icon,
  InfoCircledIcon,
  ExclamationTriangleIcon,
} from '@radix-ui/react-icons'

function SectionBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Box mb="6">
      <Heading size="4" mb="4" color="gray">{title}</Heading>
      <Card>
        <Box p="4">{children}</Box>
      </Card>
    </Box>
  )
}

const BUTTON_VARIANTS = ['classic', 'solid', 'soft', 'surface', 'outline', 'ghost'] as const
function ButtonShowcase() {
  const labelStyle: React.CSSProperties = {
    fontSize: 12,
    color: 'var(--gray-10)',
    textAlign: 'center',
    paddingBottom: 4,
  }
  const rowLabelStyle: React.CSSProperties = {
    fontSize: 12,
    color: 'var(--gray-10)',
    paddingRight: 12,
    whiteSpace: 'nowrap',
    display: 'flex',
    alignItems: 'center',
  }

  return (
    <Box style={{ overflowX: 'auto' }}>
      <Box style={{ minWidth: 640 }}>
        {/* Column headers */}
        <Flex gap="3" mb="2" style={{ paddingLeft: 90 }}>
          <Box style={{ ...labelStyle, width: 120 }}>Accent</Box>
          <Box style={{ ...labelStyle, width: 120 }}>Gray</Box>
          <Box style={{ ...labelStyle, width: 120 }}>Disabled</Box>
          <Box style={{ ...labelStyle, width: 120 }}>Loading</Box>
        </Flex>

        {/* Sub-column headers */}
        <Flex gap="3" mb="4" style={{ paddingLeft: 90 }}>
          <Box style={{ ...labelStyle, width: 56 }}>normal</Box>
          <Box style={{ ...labelStyle, width: 56 }}>high ↑</Box>
          <Box style={{ ...labelStyle, width: 56 }}>normal</Box>
          <Box style={{ ...labelStyle, width: 56 }}>high ↑</Box>
          <Box style={{ ...labelStyle, width: 120 }} />
          <Box style={{ ...labelStyle, width: 120 }} />
        </Flex>

        {BUTTON_VARIANTS.map((variant) => (
          <Flex key={variant} align="center" gap="3" mb="3">
            <Box style={{ ...rowLabelStyle, width: 78 }}>
              {variant.charAt(0).toUpperCase() + variant.slice(1)}
            </Box>
            <Button variant={variant} style={{ width: 56 }}>
              Next <ArrowRightIcon />
            </Button>
            <Button variant={variant} highContrast style={{ width: 56 }}>
              Next <ArrowRightIcon />
            </Button>
            <Button variant={variant} color="gray" style={{ width: 56 }}>
              Next <ArrowRightIcon />
            </Button>
            <Button variant={variant} color="gray" highContrast style={{ width: 56 }}>
              Next <ArrowRightIcon />
            </Button>
            <Button variant={variant} disabled style={{ width: 120 }}>
              Next <ArrowRightIcon />
            </Button>
            <Button variant={variant} loading style={{ width: 120 }} />
          </Flex>
        ))}
      </Box>
    </Box>
  )
}

function App() {
  const [sliderValue, setSliderValue] = useState([40])
  const [checked, setChecked] = useState(false)
  const [switchOn, setSwitchOn] = useState(true)
  const [radioValue, setRadioValue] = useState('option1')
  const [selectValue, setSelectValue] = useState('')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [alertOpen, setAlertOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')
  const [segment, setSegment] = useState('list')
  const [appearanceMode, setAppearanceMode] = useState<'light' | 'dark'>('light')

  return (
    <Theme accentColor="lime" grayColor="mauve" appearance={appearanceMode} radius="medium">
      <Box style={{ minHeight: '100vh', background: 'var(--color-background)' }}>

        {/* Header */}
        <Box
          style={{
            borderBottom: '1px solid var(--gray-a5)',
            background: 'var(--color-panel)',
            position: 'sticky',
            top: 0,
            zIndex: 10,
          }}
          px="6"
          py="3"
        >
          <Flex align="center" justify="between" gap="4">
            <Flex align="center" gap="3">
              <Box
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  background: 'var(--accent-9)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <StarFilledIcon color="white" />
              </Box>
              <Heading size="4">Radix Playground</Heading>
              <Badge color="lime" variant="soft">lime + mauve</Badge>
            </Flex>
            <Flex align="center" gap="2">
              <Button
                variant="ghost"
                size="2"
                onClick={() => setAppearanceMode(m => m === 'light' ? 'dark' : 'light')}
              >
                {appearanceMode === 'light' ? '🌙 Dark' : '☀️ Light'}
              </Button>
              <IconButton variant="ghost" radius="full">
                <BellIcon />
              </IconButton>
              <Avatar size="2" fallback="VP" color="lime" />
            </Flex>
          </Flex>
        </Box>

        <Container size="4" px="6" py="6">

          {/* Button Showcase */}
          <SectionBlock title="Buttons — todas as variantes">
            <ButtonShowcase />
            <Separator size="4" my="4" />
            <Flex wrap="wrap" gap="2" align="center">
              <Text size="2" color="gray">Tamanhos:</Text>
              <Button size="1">Size 1</Button>
              <Button size="2">Size 2</Button>
              <Button size="3">Size 3</Button>
              <Button size="4">Size 4</Button>
              <Separator orientation="vertical" size="2" />
              <Text size="2" color="gray">Icon:</Text>
              <IconButton variant="solid"><PlusIcon /></IconButton>
              <IconButton variant="soft"><HeartIcon /></IconButton>
              <IconButton variant="outline"><BookmarkIcon /></IconButton>
              <IconButton variant="ghost"><Share1Icon /></IconButton>
              <IconButton variant="classic"><GearIcon /></IconButton>
            </Flex>
          </SectionBlock>

          {/* Badges */}
          <SectionBlock title="Badges">
            <Flex direction="column" gap="3">
              <Flex wrap="wrap" gap="2" align="center">
                {(['lime', 'blue', 'red', 'green', 'orange', 'purple', 'pink', 'cyan', 'gray'] as const).map(c => (
                  <Badge key={c} color={c} variant="solid">{c}</Badge>
                ))}
              </Flex>
              <Flex wrap="wrap" gap="2" align="center">
                {(['lime', 'blue', 'red', 'green', 'orange', 'purple', 'pink', 'cyan', 'gray'] as const).map(c => (
                  <Badge key={c} color={c} variant="soft">{c}</Badge>
                ))}
              </Flex>
              <Flex wrap="wrap" gap="2" align="center">
                {(['lime', 'blue', 'red', 'green', 'orange', 'purple', 'pink', 'cyan', 'gray'] as const).map(c => (
                  <Badge key={c} color={c} variant="outline">{c}</Badge>
                ))}
              </Flex>
            </Flex>
          </SectionBlock>

          {/* Typography */}
          <SectionBlock title="Typography">
            <Flex direction="column" gap="3">
              <Heading size="9">Heading 9 — Display</Heading>
              <Heading size="7">Heading 7 — Title</Heading>
              <Heading size="5">Heading 5 — Section</Heading>
              <Heading size="3">Heading 3 — Subsection</Heading>
              <Text size="4">Body text size 4 — Lorem ipsum dolor sit amet, consectetur adipiscing elit.</Text>
              <Text size="2" color="gray">Body text size 2 muted — Subtle description used for hints and captions.</Text>
              <Blockquote>"Good design is as little design as possible." — Dieter Rams</Blockquote>
              <Flex gap="2" align="center" wrap="wrap">
                <Code>const x = 42</Code>
                <Kbd>⌘ K</Kbd>
                <Kbd>Ctrl + S</Kbd>
                <Link href="#">Radix UI Themes</Link>
                <Quote>To infinity and beyond</Quote>
              </Flex>
            </Flex>
          </SectionBlock>

          {/* Form Controls */}
          <SectionBlock title="Form Controls">
            <Grid columns={{ initial: '1', sm: '2' }} gap="5">
              <Flex direction="column" gap="3">
                <Box>
                  <Text size="2" mb="1" weight="medium" as="div">TextField</Text>
                  <TextField.Root placeholder="Pesquise algo…" size="2">
                    <TextField.Slot><MagnifyingGlassIcon /></TextField.Slot>
                  </TextField.Root>
                </Box>
                <Box>
                  <Text size="2" mb="1" weight="medium" as="div">Com ícone direito</Text>
                  <TextField.Root placeholder="Usuário" size="2">
                    <TextField.Slot side="right"><PersonIcon /></TextField.Slot>
                  </TextField.Root>
                </Box>
                <Box>
                  <Text size="2" mb="1" weight="medium" as="div">TextArea</Text>
                  <TextArea placeholder="Descreva algo…" rows={3} />
                </Box>
                <Box>
                  <Text size="2" mb="1" weight="medium" as="div">Select</Text>
                  <Select.Root value={selectValue} onValueChange={setSelectValue}>
                    <Select.Trigger placeholder="Escolha uma opção" />
                    <Select.Content>
                      <Select.Group>
                        <Select.Label>Frutas</Select.Label>
                        <Select.Item value="apple">Maçã</Select.Item>
                        <Select.Item value="banana">Banana</Select.Item>
                        <Select.Item value="lime">Limão</Select.Item>
                      </Select.Group>
                      <Select.Separator />
                      <Select.Group>
                        <Select.Label>Vegetais</Select.Label>
                        <Select.Item value="carrot">Cenoura</Select.Item>
                        <Select.Item value="broccoli">Brócolis</Select.Item>
                      </Select.Group>
                    </Select.Content>
                  </Select.Root>
                </Box>
              </Flex>
              <Flex direction="column" gap="4">
                <Flex align="center" justify="between">
                  <Text size="2">Checkbox</Text>
                  <Checkbox checked={checked} onCheckedChange={(v) => setChecked(Boolean(v))} />
                </Flex>
                <Flex align="center" justify="between">
                  <Text size="2">Switch — {switchOn ? 'ligado' : 'desligado'}</Text>
                  <Switch checked={switchOn} onCheckedChange={setSwitchOn} />
                </Flex>
                <Box>
                  <Text size="2" mb="2" weight="medium" as="div">Radio Group</Text>
                  <RadioGroup.Root value={radioValue} onValueChange={setRadioValue}>
                    <Flex direction="column" gap="2">
                      {['option1', 'option2', 'option3'].map(opt => (
                        <Text key={opt} as="label" size="2">
                          <Flex gap="2" align="center">
                            <RadioGroup.Item value={opt} />
                            {opt.replace('option', 'Opção ')}
                          </Flex>
                        </Text>
                      ))}
                    </Flex>
                  </RadioGroup.Root>
                </Box>
                <Box>
                  <Text size="2" mb="2" weight="medium" as="div">Slider — {sliderValue[0]}%</Text>
                  <Slider value={sliderValue} onValueChange={setSliderValue} min={0} max={100} />
                </Box>
              </Flex>
            </Grid>
          </SectionBlock>

          {/* Progress & Feedback */}
          <SectionBlock title="Progress & Feedback">
            <Flex direction="column" gap="4">
              <Flex align="center" gap="4">
                <Text size="2" style={{ minWidth: 100 }}>Indeterminate</Text>
                <Box style={{ flex: 1 }}><Progress /></Box>
              </Flex>
              <Flex align="center" gap="4">
                <Text size="2" style={{ minWidth: 100 }}>60%</Text>
                <Box style={{ flex: 1 }}><Progress value={60} /></Box>
              </Flex>
              <Flex align="center" gap="4">
                <Text size="2" style={{ minWidth: 100 }}>100%</Text>
                <Box style={{ flex: 1 }}><Progress value={100} color="lime" /></Box>
              </Flex>
              <Flex gap="4" align="center">
                <Spinner />
                <Spinner size="3" />
                <Text size="2" color="gray">Carregando…</Text>
              </Flex>
            </Flex>
          </SectionBlock>

          {/* Callouts */}
          <SectionBlock title="Callouts">
            <Flex direction="column" gap="3">
              <Callout.Root color="lime">
                <Callout.Icon><InfoCircledIcon /></Callout.Icon>
                <Callout.Text>Você tem acesso de administrador neste projeto.</Callout.Text>
              </Callout.Root>
              <Callout.Root color="blue">
                <Callout.Icon><InfoCircledIcon /></Callout.Icon>
                <Callout.Text>Uma nova versão está disponível.</Callout.Text>
              </Callout.Root>
              <Callout.Root color="red">
                <Callout.Icon><ExclamationTriangleIcon /></Callout.Icon>
                <Callout.Text>Erro ao salvar. Verifique sua conexão.</Callout.Text>
              </Callout.Root>
              <Callout.Root color="orange">
                <Callout.Icon><ExclamationTriangleIcon /></Callout.Icon>
                <Callout.Text>Atenção: esta ação não pode ser desfeita.</Callout.Text>
              </Callout.Root>
            </Flex>
          </SectionBlock>

          {/* Tabs & Segmented Control */}
          <SectionBlock title="Tabs & Segmented Control">
            <Flex direction="column" gap="5">
              <Box>
                <Text size="2" mb="3" weight="medium" as="div">Segmented Control</Text>
                <SegmentedControl.Root value={segment} onValueChange={setSegment}>
                  <SegmentedControl.Item value="list">Lista</SegmentedControl.Item>
                  <SegmentedControl.Item value="grid">Grade</SegmentedControl.Item>
                  <SegmentedControl.Item value="board">Board</SegmentedControl.Item>
                </SegmentedControl.Root>
              </Box>
              <Box>
                <Text size="2" mb="3" weight="medium" as="div">Tabs</Text>
                <Tabs.Root value={activeTab} onValueChange={setActiveTab}>
                  <Tabs.List>
                    <Tabs.Trigger value="overview">Visão Geral</Tabs.Trigger>
                    <Tabs.Trigger value="analytics">Analytics</Tabs.Trigger>
                    <Tabs.Trigger value="reports">Relatórios</Tabs.Trigger>
                    <Tabs.Trigger value="settings">Configurações</Tabs.Trigger>
                  </Tabs.List>
                  <Box pt="4">
                    <Text size="2">
                      {activeTab === 'overview' && 'Conteúdo da aba de visão geral.'}
                      {activeTab === 'analytics' && 'Gráficos e métricas de analytics.'}
                      {activeTab === 'reports' && 'Relatórios e exportações.'}
                      {activeTab === 'settings' && 'Configurações do usuário.'}
                    </Text>
                  </Box>
                </Tabs.Root>
              </Box>
            </Flex>
          </SectionBlock>

          {/* Table & DataList */}
          <SectionBlock title="Table & DataList">
            <Grid columns={{ initial: '1', md: '2' }} gap="5">
              <Box>
                <Text size="2" mb="3" weight="medium" as="div">Table</Text>
                <Table.Root variant="surface">
                  <Table.Header>
                    <Table.Row>
                      <Table.ColumnHeaderCell>Nome</Table.ColumnHeaderCell>
                      <Table.ColumnHeaderCell>Status</Table.ColumnHeaderCell>
                      <Table.ColumnHeaderCell>Valor</Table.ColumnHeaderCell>
                    </Table.Row>
                  </Table.Header>
                  <Table.Body>
                    <Table.Row>
                      <Table.Cell>Ana Lima</Table.Cell>
                      <Table.Cell><Badge color="lime" size="1">Ativo</Badge></Table.Cell>
                      <Table.Cell>R$ 1.200</Table.Cell>
                    </Table.Row>
                    <Table.Row>
                      <Table.Cell>Bruno Costa</Table.Cell>
                      <Table.Cell><Badge color="orange" size="1">Pendente</Badge></Table.Cell>
                      <Table.Cell>R$ 840</Table.Cell>
                    </Table.Row>
                    <Table.Row>
                      <Table.Cell>Carla Dias</Table.Cell>
                      <Table.Cell><Badge color="red" size="1">Inativo</Badge></Table.Cell>
                      <Table.Cell>R$ 0</Table.Cell>
                    </Table.Row>
                  </Table.Body>
                </Table.Root>
              </Box>
              <Box>
                <Text size="2" mb="3" weight="medium" as="div">DataList</Text>
                <DataList.Root>
                  <DataList.Item>
                    <DataList.Label minWidth="100px">Status</DataList.Label>
                    <DataList.Value><Badge color="lime">Verificado</Badge></DataList.Value>
                  </DataList.Item>
                  <DataList.Item>
                    <DataList.Label minWidth="100px">ID</DataList.Label>
                    <DataList.Value><Code>usr_9a8b7c</Code></DataList.Value>
                  </DataList.Item>
                  <DataList.Item>
                    <DataList.Label minWidth="100px">Nome</DataList.Label>
                    <DataList.Value>Vinícius Pacheco</DataList.Value>
                  </DataList.Item>
                  <DataList.Item>
                    <DataList.Label minWidth="100px">Email</DataList.Label>
                    <DataList.Value><Link href="#">vini@infoapps.app</Link></DataList.Value>
                  </DataList.Item>
                </DataList.Root>
              </Box>
            </Grid>
          </SectionBlock>

          {/* Overlays */}
          <SectionBlock title="Overlays & Menus">
            <Flex wrap="wrap" gap="3" align="start">

              <Dialog.Root open={dialogOpen} onOpenChange={setDialogOpen}>
                <Dialog.Trigger>
                  <Button variant="soft">Abrir Dialog</Button>
                </Dialog.Trigger>
                <Dialog.Content maxWidth="450px">
                  <Dialog.Title>Editar perfil</Dialog.Title>
                  <Dialog.Description size="2" mb="4">
                    Atualize suas informações abaixo.
                  </Dialog.Description>
                  <Flex direction="column" gap="3">
                    <TextField.Root placeholder="Nome completo" defaultValue="Vinícius Pacheco" />
                    <TextField.Root placeholder="Email" defaultValue="vini@infoapps.app" />
                  </Flex>
                  <Flex gap="3" mt="4" justify="end">
                    <Dialog.Close><Button variant="soft" color="gray">Cancelar</Button></Dialog.Close>
                    <Dialog.Close><Button>Salvar</Button></Dialog.Close>
                  </Flex>
                </Dialog.Content>
              </Dialog.Root>

              <AlertDialog.Root open={alertOpen} onOpenChange={setAlertOpen}>
                <AlertDialog.Trigger>
                  <Button variant="soft" color="red">Alert Dialog</Button>
                </AlertDialog.Trigger>
                <AlertDialog.Content maxWidth="450px">
                  <AlertDialog.Title>Excluir conta</AlertDialog.Title>
                  <AlertDialog.Description size="2">
                    Esta ação é permanente e não pode ser desfeita.
                  </AlertDialog.Description>
                  <Flex gap="3" mt="4" justify="end">
                    <AlertDialog.Cancel><Button variant="soft" color="gray">Cancelar</Button></AlertDialog.Cancel>
                    <AlertDialog.Action><Button color="red">Excluir</Button></AlertDialog.Action>
                  </Flex>
                </AlertDialog.Content>
              </AlertDialog.Root>

              <Popover.Root>
                <Popover.Trigger>
                  <Button variant="soft">Popover</Button>
                </Popover.Trigger>
                <Popover.Content width="300px">
                  <Flex direction="column" gap="3">
                    <Heading size="3">Configurações rápidas</Heading>
                    <Flex align="center" justify="between">
                      <Text size="2">Notificações</Text>
                      <Switch defaultChecked />
                    </Flex>
                    <Flex align="center" justify="between">
                      <Text size="2">Modo privado</Text>
                      <Switch />
                    </Flex>
                    <Button size="2" variant="soft">Salvar</Button>
                  </Flex>
                </Popover.Content>
              </Popover.Root>

              <Tooltip content="Você encontrou um tooltip! 🎉">
                <Button variant="outline">Hover em mim</Button>
              </Tooltip>

              <DropdownMenu.Root>
                <DropdownMenu.Trigger>
                  <Button variant="surface">
                    <GearIcon /> Menu <DropdownMenu.TriggerIcon />
                  </Button>
                </DropdownMenu.Trigger>
                <DropdownMenu.Content>
                  <DropdownMenu.Item><PersonIcon /> Perfil</DropdownMenu.Item>
                  <DropdownMenu.Item><GearIcon /> Configurações</DropdownMenu.Item>
                  <DropdownMenu.Separator />
                  <DropdownMenu.Sub>
                    <DropdownMenu.SubTrigger>Mais opções</DropdownMenu.SubTrigger>
                    <DropdownMenu.SubContent>
                      <DropdownMenu.Item>Exportar</DropdownMenu.Item>
                      <DropdownMenu.Item>Importar</DropdownMenu.Item>
                    </DropdownMenu.SubContent>
                  </DropdownMenu.Sub>
                  <DropdownMenu.Separator />
                  <DropdownMenu.Item color="red"><Cross2Icon /> Sair</DropdownMenu.Item>
                </DropdownMenu.Content>
              </DropdownMenu.Root>

              <HoverCard.Root>
                <HoverCard.Trigger>
                  <Link href="#">@radix_ui</Link>
                </HoverCard.Trigger>
                <HoverCard.Content maxWidth="280px">
                  <Flex gap="3">
                    <Avatar size="4" fallback="R" color="lime" radius="full" />
                    <Box>
                      <Heading size="3">Radix UI</Heading>
                      <Text size="2" color="gray">@radix_ui</Text>
                      <Text size="2" mt="2">Componentes acessíveis para sistemas de design.</Text>
                    </Box>
                  </Flex>
                </HoverCard.Content>
              </HoverCard.Root>

              <ContextMenu.Root>
                <ContextMenu.Trigger>
                  <Box
                    p="3"
                    style={{
                      border: '2px dashed var(--gray-a7)',
                      borderRadius: 8,
                      cursor: 'context-menu',
                      userSelect: 'none',
                    }}
                  >
                    <Text size="2" color="gray">Botão direito aqui</Text>
                  </Box>
                </ContextMenu.Trigger>
                <ContextMenu.Content>
                  <ContextMenu.Item><CheckIcon /> Selecionar</ContextMenu.Item>
                  <ContextMenu.Item><Share1Icon /> Compartilhar</ContextMenu.Item>
                  <ContextMenu.Separator />
                  <ContextMenu.Item color="red"><Cross2Icon /> Excluir</ContextMenu.Item>
                </ContextMenu.Content>
              </ContextMenu.Root>

            </Flex>
          </SectionBlock>

          {/* Cards */}
          <SectionBlock title="Cards">
            <Grid columns={{ initial: '1', sm: '2', md: '3' }} gap="4">
              <Card asChild>
                <a href="#" style={{ textDecoration: 'none' }}>
                  <Flex gap="3" align="center">
                    <Avatar size="4" fallback="AL" color="blue" radius="full" />
                    <Box>
                      <Text size="2" weight="bold" as="div">Ana Lima</Text>
                      <Text size="2" color="gray" as="div">Designer · default</Text>
                    </Box>
                  </Flex>
                </a>
              </Card>
              <Card variant="surface">
                <Flex gap="3" align="center">
                  <Avatar size="4" fallback="BC" color="lime" radius="full" />
                  <Box>
                    <Text size="2" weight="bold" as="div">Bruno Costa</Text>
                    <Text size="2" color="gray" as="div">Engenheiro · surface</Text>
                  </Box>
                </Flex>
              </Card>
              <Card variant="classic">
                <Flex gap="3" align="center">
                  <Avatar size="4" fallback="CD" color="orange" radius="full" />
                  <Box>
                    <Text size="2" weight="bold" as="div">Carla Dias</Text>
                    <Text size="2" color="gray" as="div">Produto · classic</Text>
                  </Box>
                </Flex>
              </Card>
              <Card style={{ gridColumn: '1 / -1' }}>
                <Inset clip="padding-box" side="top" pb="current">
                  <AspectRatio ratio={16 / 4}>
                    <Box
                      style={{
                        background: 'linear-gradient(135deg, var(--lime-9), var(--lime-6))',
                        height: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Heading size="7" style={{ color: 'white' }}>Inset + AspectRatio</Heading>
                    </Box>
                  </AspectRatio>
                </Inset>
                <Text size="2" mt="3">
                  Card com <Code>Inset</Code> para imagem sangrar até as bordas.
                </Text>
              </Card>
            </Grid>
          </SectionBlock>

          {/* Avatars */}
          <SectionBlock title="Avatars">
            <Flex direction="column" gap="3">
              <Flex wrap="wrap" gap="2" align="center">
                <Text size="2" color="gray" style={{ minWidth: 60 }}>Tamanhos:</Text>
                {(['1', '2', '3', '4', '5', '6', '7', '8', '9'] as const).map(size => (
                  <Avatar key={size} size={size} fallback={size} color="lime" />
                ))}
              </Flex>
              <Flex wrap="wrap" gap="2" align="center">
                <Text size="2" color="gray" style={{ minWidth: 60 }}>Cores:</Text>
                {(['lime', 'blue', 'red', 'orange', 'purple', 'pink', 'cyan', 'gray'] as const).map(c => (
                  <Avatar key={c} size="4" fallback={c[0].toUpperCase()} color={c} />
                ))}
              </Flex>
              <Flex wrap="wrap" gap="2" align="center">
                <Text size="2" color="gray" style={{ minWidth: 60 }}>Radius:</Text>
                {(['none', 'small', 'medium', 'large', 'full'] as const).map(r => (
                  <Avatar key={r} size="4" fallback="R" color="lime" radius={r} />
                ))}
              </Flex>
            </Flex>
          </SectionBlock>

          {/* Scroll Area */}
          <SectionBlock title="Scroll Area">
            <ScrollArea type="always" scrollbars="vertical" style={{ height: 180 }}>
              <Box p="2" pr="5">
                {Array.from({ length: 20 }, (_, i) => (
                  <Flex
                    key={i}
                    align="center"
                    gap="3"
                    py="2"
                    style={{ borderBottom: '1px solid var(--gray-a4)' }}
                  >
                    <Avatar size="2" fallback={String(i + 1)} color="lime" />
                    <Box style={{ flex: 1 }}>
                      <Text size="2" weight="medium" as="div">Item #{i + 1}</Text>
                      <Text size="1" color="gray" as="div">Scroll area item</Text>
                    </Box>
                    <Badge color="lime" size="1" variant="soft">Novo</Badge>
                  </Flex>
                ))}
              </Box>
            </ScrollArea>
          </SectionBlock>

          {/* Color Palette */}
          <SectionBlock title="Paleta de cores do tema (lime + mauve)">
            <Flex direction="column" gap="4">
              <Box>
                <Text size="2" mb="2" weight="medium" as="div">Lime (accent) — escala 1–12</Text>
                <Flex gap="2" wrap="wrap">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(step => (
                    <Box
                      key={step}
                      title={`--lime-${step}`}
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 6,
                        background: `var(--lime-${step})`,
                        border: '1px solid var(--gray-a5)',
                      }}
                    />
                  ))}
                </Flex>
              </Box>
              <Box>
                <Text size="2" mb="2" weight="medium" as="div">Mauve (gray) — escala 1–12</Text>
                <Flex gap="2" wrap="wrap">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(step => (
                    <Box
                      key={step}
                      title={`--mauve-${step}`}
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 6,
                        background: `var(--mauve-${step})`,
                        border: '1px solid var(--gray-a5)',
                      }}
                    />
                  ))}
                </Flex>
              </Box>
            </Flex>
          </SectionBlock>

          {/* Footer */}
          <Box pt="2">
            <Separator size="4" mb="4" />
            <Flex justify="between" align="center" wrap="wrap" gap="3" pb="6">
              <Text size="2" color="gray">
                Radix UI Themes v3.3.0 Playground
              </Text>
              <Flex gap="2" wrap="wrap">
                <Badge variant="outline" color="gray">v3.3.0</Badge>
                <Badge variant="soft" color="lime">accentColor="lime"</Badge>
                <Badge variant="soft" color="gray">grayColor="mauve"</Badge>
              </Flex>
            </Flex>
          </Box>

        </Container>
      </Box>
    </Theme>
  )
}

export default App
