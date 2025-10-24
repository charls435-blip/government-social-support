# Government Social Support Application

A modern, multilingual React application for government social support form submission with AI-powered writing assistance.

## 🚀 How to Run the Project

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn package manager

### Installation & Setup

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd Government-Social-Support
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:

   ```bash
   # OpenAI API Configuration
   VITE_OPENAI_API_KEY=your_openai_api_key_here
   ```

4. **Start the development server**

   ```bash
   npm run dev
   ```

5. **Access the application**
   Open your browser and navigate to `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔑 OpenAI API Key Setup

### Getting an API Key

1. **Create an OpenAI Account**

   - Visit [OpenAI Platform](https://platform.openai.com/)
   - Sign up or log in to your account

2. **Generate API Key**

   - Navigate to API Keys section in your dashboard
   - Click "Create new secret key"
   - Copy the generated key

3. **Configure the Application**

   - Create a `.env` file in the project root
   - Add your API key:
     ```bash
     VITE_OPENAI_API_KEY=sk-your-actual-api-key-here
     ```

4. **Restart the Development Server**
   ```bash
   npm run dev
   ```

### API Key Security

- Never commit your `.env` file to version control
- The `.env` file is already included in `.gitignore`
- Keep your API key secure and don't share it publicly

### Features Requiring API Key

- AI Writing Assistant for form fields
- Automatic text generation for:
  - Current financial situation
  - Employment circumstances
  - Reasons for applying

## 🏗️ Architecture & Technical Decisions

### Project Structure

```
src/
├── components/           # Reusable UI components
├── pages/               # Page components and routing
│   ├── Home/           # Main form page
│   └── Submitted/      # Success page
├── providers/          # React context providers
├── shared/             # Shared utilities and configurations
│   ├── constants/      # Application constants
│   ├── hooks/         # Custom React hooks
│   ├── i18n/          # Internationalization
│   ├── services/      # External API services
│   └── ui/            # UI components and themes
└── App.tsx            # Main application component
```

### Key Architectural Decisions

#### 1. **Multi-Step Form Architecture**

- **Decision**: Implemented a custom multi-step form system
- **Rationale**: Provides better UX for complex forms, reduces cognitive load
- **Implementation**:
  - Custom `useMultiStepForm` hook for step validation
  - Step-based field validation using Zod schemas
  - Progressive form completion with navigation controls

#### 2. **Internationalization (i18n)**

- **Decision**: Full RTL support with Arabic and English
- **Rationale**: Serves diverse government users with native language support
- **Implementation**:
  - i18next with browser language detection
  - RTL layout support for Arabic
  - Localized form validation messages

#### 3. **AI Integration Strategy**

- **Decision**: OpenAI GPT-3.5-turbo for text generation
- **Rationale**: Provides intelligent assistance for form completion
- **Implementation**:
  - Context-aware prompt engineering
  - Language-specific text generation
  - Graceful fallback when API is unavailable

#### 4. **Form Validation & State Management**

- **Decision**: React Hook Form with Zod validation
- **Rationale**: Type-safe validation with excellent performance
- **Implementation**:
  - Schema-based validation with TypeScript
  - Step-by-step validation for multi-step forms
  - Real-time error handling and user feedback

#### 5. **UI/UX Design System**

- **Decision**: Material-UI with custom theming
- **Rationale**: Consistent design system with accessibility features
- **Implementation**:
  - Custom theme with government-appropriate colors
  - Responsive design for various screen sizes
  - Custom typography variants for better readability

### Technology Stack

#### Frontend

- **React 19** - Latest React with concurrent features
- **TypeScript** - Type safety and better developer experience
- **Vite** - Fast build tool and development server
- **Material-UI** - Component library with custom theming

#### Form Management

- **React Hook Form** - Performant form handling
- **Zod** - Schema validation with TypeScript integration
- **@hookform/resolvers** - Integration between React Hook Form and Zod

#### Internationalization

- **i18next** - Internationalization framework
- **react-i18next** - React integration for i18next
- **i18next-browser-languagedetector** - Automatic language detection

#### AI Integration

- **OpenAI API** - GPT-3.5-turbo for text generation
- **Custom service layer** - Abstracted API calls with error handling

#### Development Tools

- **ESLint** - Code linting and formatting
- **TypeScript** - Static type checking
- **Vite** - Build tooling and development server

### Key Improvements & Features

#### 1. **Progressive Form Completion**

- Users can save progress and return later
- Step-by-step validation prevents data loss
- Clear navigation between form sections

#### 2. **AI-Powered Assistance**

- Context-aware text generation
- Language-specific suggestions
- Fallback handling when AI is unavailable

#### 3. **Accessibility & Usability**

- RTL support for Arabic users
- Responsive design for all devices
- Clear error messages and validation feedback

#### 4. **Performance Optimizations**

- Lazy loading of form components
- Optimized re-renders with React.memo
- Efficient form validation with minimal API calls

#### 5. **Developer Experience**

- TypeScript for type safety
- Custom hooks for reusable logic
- Modular component architecture
- Comprehensive error handling

### Future Enhancements

1. **Data Persistence**

   - Local storage for form draft saving
   - Backend integration for form submission
   - User session management

2. **Enhanced AI Features**

   - Document analysis and suggestions
   - Smart field auto-completion
   - Multi-language document generation

3. **Accessibility Improvements**

   - Screen reader optimization
   - Keyboard navigation enhancements
   - High contrast mode support

4. **Performance Optimizations**
   - Code splitting for faster loading
   - Image optimization
   - Caching strategies

## 📝 Development Notes

### Environment Variables

```env
VITE_OPENAI_API_KEY=
VITE_OPENAI_MODEL=
VITE_OPENAI_API_URL=gpt-3.5-turbo
```

- All environment variables must be prefixed with `VITE_` for Vite to expose them

### Code Organization

- Components are organized by feature/domain
- Shared utilities are in the `shared/` directory
- Custom hooks provide reusable business logic
- Services handle external API integrations

### Testing Strategy

- Form validation testing with various input scenarios
- AI service integration testing
- Internationalization testing for both languages
- Responsive design testing across devices

This application demonstrates modern React development practices with a focus on user experience, accessibility, and maintainable code architecture.
