import React from "react";
import ButtonBlurExample from "./style_components/examples/ButtonBlurExample";
import TestSeriUi from "./style_components/examples/Test";
import TableExample from "./style_components/examples/TableExample";
import InputExample from "./style_components/examples/InputExample";
import SearchExample from "./style_components/examples/SearchExample";
import SelectExample from "./style_components/examples/SelectExample";
import ButtonExample from "./style_components/examples/ButtonExample";
import CustomModalExample from "./style_components/examples/CustomModalExample";
import TutorialBox from "./components/TutorialBox";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { dracula } from "react-syntax-highlighter/dist/esm/styles/prism";
import UploadExample from "./style_components/uploads/UploadExample";
import ToastExample from "./style_components/examples/ToastExample";
import AnimationExample from "./style_components/examples/AnimationExample";
import TestDraft from "./draft/TestDraft";
export default function DemoAndDocs() {
  return (
    <div>
      <div>
        <TestDraft />
        <AnimationExample />
      </div>
      <div>
        <UploadExample />
      </div>
      {/* Modal Section */}
      <h3 className="text-[26px] font-[700] text-left">1. Modal</h3>
      <CustomModalExample />
      <TutorialBox
        componentName="ConfirmDelete"
        description="A confirmation modal for delete actions with warning message and translation support."
        propsInterface={
          <SyntaxHighlighter language="typescript" style={dracula}>
            {`interface Props {
  onExcute?: () => void;
  isModalOpen: boolean;
  setIsModalOpen: Dispatch<SetStateAction<boolean>>;
  content?: string;
  contentKey?: string; // Translation key for content
  contentParams?: Record<string, string | number>; // Parameters for interpolation
}`}
          </SyntaxHighlighter>
        }
        exampleCode={
          <SyntaxHighlighter language="tsx" style={dracula}>
            {`import { ConfirmDelete, UI_KEYS } from "@tnbt/react-favorit-style";
import { useTranslation } from "react-i18next";
import { useState } from "react";

function MyComponent() {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useTranslation();
  
  return (
    <>
      <button onClick={() => setIsOpen(true)}>
        {t(UI_KEYS.button.delete, "Delete")}
      </button>
      
      <ConfirmDelete
        isModalOpen={isOpen}
        setIsModalOpen={setIsOpen}
        onExcute={() => console.log("Deleted")}
        contentKey="content.deleteOrders"
        contentParams={{ count: 5 }}
      />
    </>
  );
}`}
          </SyntaxHighlighter>
        }
      />

      {/* Toast Section */}
      <h3 className="text-[26px] font-[700] text-left mt-8">2. Toast SeraUi</h3>
      <TestSeriUi />
       <h3 className="text-[26px] font-[700] text-left mt-8">Toast example</h3>
      <ToastExample />
      <TutorialBox
        componentName="Notification"
        description="Toast notification system for displaying success, error, warning, and info messages."
        propsInterface={
          <SyntaxHighlighter language="typescript" style={dracula}>
            {`interface NotificationProps {
  message: string;
  type?: "success" | "error" | "warning" | "info";
  duration?: number;
  position?: NotificationPosition;
}`}
          </SyntaxHighlighter>
        }
        exampleCode={
          <SyntaxHighlighter language="tsx" style={dracula}>
            {`import { Notification } from "@tnbt/react-favorit-style";

// Show notification
Notification.success("Operation completed!");
Notification.error("Something went wrong");
Notification.warning("Please check your input");
Notification.info("New update available");`}
          </SyntaxHighlighter>
        }
      />

      {/* Button Section */}
      <h3 className="text-[26px] font-[700] text-left mt-8">4. Button</h3>
      <ButtonExample />
      <TutorialBox
        componentName="ButtonCommon"
        description="A versatile button component with multiple variants, sizes, and icon support."
        propsInterface={
          <SyntaxHighlighter language="typescript" style={dracula}>
            {`interface ButtonCommonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "default" | "continue" | "agree" | "delete" | "cancel" 
    | "next" | "back" | "submit" | "warning" | "info";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  fullWidth?: boolean;
  className?: string;
  type?: "button" | "submit" | "reset";
  icon?: React.ReactNode | React.ComponentType | keyof typeof icons;
  iconPosition?: "left" | "right";
  iconClass?: string;
}`}
          </SyntaxHighlighter>
        }
        exampleCode={
          <SyntaxHighlighter language="tsx" style={dracula}>
            {`import { ButtonCommon, icons } from "@tnbt/react-favorit-style";

function MyComponent() {
  return (
    <>
      <ButtonCommon variant="default" size="md">
        Default Button
      </ButtonCommon>
      
      <ButtonCommon 
        variant="delete" 
        icon={icons.trash}
        iconPosition="left"
        onClick={() => console.log("Delete")}
      >
        Delete Item
      </ButtonCommon>
      
      <ButtonCommon 
        variant="submit" 
        fullWidth
        className="bg-blue-600 hover:bg-blue-700"
      >
        Custom Styled Button
      </ButtonCommon>
    </>
  );
}`}
          </SyntaxHighlighter>
        }
      />

      {/* Button Blur Section */}
      <h3 className="text-[26px] font-[700] mt-8 text-left">5. Button Blur With Compatible Background(Glassmorphism)</h3>
      <ButtonBlurExample />
      <TutorialBox
        componentName="ButtonBlur"
        description="Glassmorphism button with blur effect, perfect for overlays and modern UI designs."
        propsInterface={
          <SyntaxHighlighter language="typescript" style={dracula}>
            {`interface ButtonBlurProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "default" | "light" | "dark";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  fullWidth?: boolean;
  className?: string;
  type?: "button" | "submit" | "reset";
  icon?: React.ReactNode | React.ComponentType;
  iconPosition?: "left" | "right";
}`}
          </SyntaxHighlighter>
        }
        exampleCode={
          <SyntaxHighlighter language="tsx" style={dracula}>
            {`import { ButtonBlur } from "@tnbt/react-favorit-style";

function MyComponent() {
  return (
    <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-8">
      <ButtonBlur variant="default" size="md">
        Glassmorphism Button
      </ButtonBlur>
      
      <ButtonBlur variant="light" fullWidth>
        Light Variant
      </ButtonBlur>
    </div>
  );
}`}
          </SyntaxHighlighter>
        }
      />

      {/* Select Section */}
      <h3 className="text-[26px] font-[700] text-left mt-8">6. Select + Dropdown</h3>
      <SelectExample />
      <TutorialBox
        componentName="SelectGray"
        description="Styled select dropdown component with customizable options and full-width support."
        propsInterface={
          <SyntaxHighlighter language="typescript" style={dracula}>
            {`interface SelectGrayProps {
  value: string;
  onChange: (value: string) => void;
  options: Array<{ key: string; label: string }>;
  placeholder?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  className?: string;
  size?: "sm" | "md" | "lg";
  isUsePlaceHolder?: boolean;
}`}
          </SyntaxHighlighter>
        }
        exampleCode={
          <SyntaxHighlighter language="tsx" style={dracula}>
            {`import { SelectGray } from "@tnbt/react-favorit-style";
import { useState } from "react";

function MyComponent() {
  const [selected, setSelected] = useState("");
  
  const options = [
    { key: "en", label: "English" },
    { key: "vi", label: "Vietnamese" },
  ];
  
  return (
    <SelectGray
      value={selected}
      onChange={setSelected}
      options={options}
      placeholder="Select language"
      fullWidth
      size="md"
    />
  );
}`}
          </SyntaxHighlighter>
        }
      />

      {/* Search Section */}
      <h3 className="text-[26px] font-[700] text-left mt-8">7. Search</h3>
      <SearchExample />
      <TutorialBox
        componentName="Search"
        description="Search input component with debounce support and customizable styling."
        propsInterface={
          <SyntaxHighlighter language="typescript" style={dracula}>
            {`interface SearchProps {
  value?: string;
  onChange?: (value: string) => void;
  onDebounceChange?: (value: string) => void;
  placeholder?: string;
  debounceMs?: number;
  className?: string;
  fullWidth?: boolean;
  disabled?: boolean;
}`}
          </SyntaxHighlighter>
        }
        exampleCode={
          <SyntaxHighlighter language="tsx" style={dracula}>
            {`import { Search } from "@tnbt/react-favorit-style";
import { useState } from "react";

function MyComponent() {
  const [searchTerm, setSearchTerm] = useState("");
  
  return (
    <Search
      value={searchTerm}
      onChange={setSearchTerm}
      onDebounceChange={(value) => {
        // Called after user stops typing
        console.log("Searching for:", value);
      }}
      placeholder="Search..."
      debounceMs={300}
      fullWidth
    />
  );
}`}
          </SyntaxHighlighter>
        }
      />

      {/* Input Section */}
      <h3 className="text-[26px] font-[700] text-left mt-8">8. Input</h3>
      <InputExample />
      <TutorialBox
        componentName="Input"
        description="Feature-rich input component with icons, validation, debounce, and error handling."
        propsInterface={
          <SyntaxHighlighter language="typescript" style={dracula}>
            {`interface InputProps {
  type?: "text" | "email" | "password" | "number" | "tel" | "url" | "search";
  value?: string;
  onChange?: (value: string) => void;
  onDebounceChange?: (value: string) => void;
  placeholder?: string;
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode | React.ComponentType;
  rightIcon?: React.ReactNode | React.ComponentType;
  fullWidth?: boolean;
  disabled?: boolean;
  required?: boolean;
  debounceMs?: number;
  showClearButton?: boolean;
  className?: string;
  size?: "sm" | "md" | "lg";
}`}
          </SyntaxHighlighter>
        }
        exampleCode={
          <SyntaxHighlighter language="tsx" style={dracula}>
            {`import { Input } from "@tnbt/react-favorit-style";
import { MdEmail, MdLock } from "react-icons/md";
import { useState } from "react";

function MyComponent() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  return (
    <>
      <Input
        type="email"
        value={email}
        onChange={setEmail}
        label="Email"
        placeholder="Enter your email"
        leftIcon={MdEmail}
        error={!email ? "Email is required" : undefined}
        fullWidth
        required
      />
      
      <Input
        type="password"
        value={password}
        onChange={setPassword}
        label="Password"
        placeholder="Enter password"
        leftIcon={MdLock}
        showClearButton
        fullWidth
      />
    </>
  );
}`}
          </SyntaxHighlighter>
        }
      />

      {/* Table Section */}
      <h3 className="text-[26px] font-[700] text-left mt-8">9. Table</h3>
      <TableExample />
      <TutorialBox
        componentName="TableCommon"
        description="Flexible table component with sorting, pagination, and customizable columns."
        propsInterface={
          <SyntaxHighlighter language="typescript" style={dracula}>
            {`interface TableCommonProps {
  headers: TableHeader[];
  rows: TableRow[];
  onRowClick?: (row: TableRow) => void;
  sortable?: boolean;
  pagination?: boolean;
  pageSize?: number;
  className?: string;
}

interface TableHeader {
  key: string;
  label: string;
  width?: number;
  align?: "left" | "center" | "right";
  sticky?: boolean;
}`}
          </SyntaxHighlighter>
        }
        exampleCode={
          <SyntaxHighlighter language="tsx" style={dracula}>
            {`import { TableCommon, type TableHeader, type TableRow } from "@tnbt/react-favorit-style";

function MyComponent() {
  const headers: TableHeader[] = [
    { key: "name", label: "Name", width: 200 },
    { key: "email", label: "Email", width: 250 },
    { key: "role", label: "Role", width: 150 },
  ];
  
  const rows: TableRow[] = [
    { id: "1", name: "John Doe", email: "john@example.com", role: "Admin" },
    { id: "2", name: "Jane Smith", email: "jane@example.com", role: "User" },
  ];
  
  return (
    <TableCommon
      headers={headers}
      rows={rows}
      onRowClick={(row) => console.log("Clicked:", row)}
      sortable
      pagination
      pageSize={10}
    />
  );
}`}
          </SyntaxHighlighter>
        }
      />
    </div>
  );
}
