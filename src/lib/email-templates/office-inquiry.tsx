import { Body, Container, Head, Heading, Html, Preview, Text } from '@react-email/components'
import type { TemplateEntry } from './registry'

interface Props {
  firstName?: string
  lastName?: string
  email?: string
  phone?: string
  message?: string
}

function OfficeInquiry({ firstName, lastName, email, phone, message }: Props) {
  return <Html lang="en" dir="ltr"><Head/><Preview>New website inquiry for The Parenting Institute</Preview>
    <Body style={body}><Container style={container}>
      <Text style={brand}>The Parenting Institute</Text>
      <Heading>New client inquiry</Heading>
      <Text>Name: {[firstName, lastName].filter(Boolean).join(' ') || 'Not provided'}</Text>
      <Text>Email: {email || 'Not provided'}</Text>
      <Text>Phone: {phone || 'Not provided'}</Text>
      <Text style={messageStyle}>{message || 'No message provided'}</Text>
    </Container></Body></Html>
}

export const template = {
  component: OfficeInquiry,
  subject: 'Client Inquiry — The Parenting Institute',
  displayName: 'Office inquiry',
  to: 'office@tpi-illinois.com',
  previewData: { firstName: 'Sample', lastName: 'Visitor', email: 'visitor@example.com', message: 'I would like to learn more about your services.' },
} satisfies TemplateEntry

const body = { backgroundColor: '#ffffff', color: '#344f59', fontFamily: 'Arial, sans-serif' }
const container = { padding: '32px 24px', maxWidth: '600px' }
const brand = { color: '#306c87', fontSize: '18px' }
const messageStyle = { whiteSpace: 'pre-wrap' as const, lineHeight: '1.7' }