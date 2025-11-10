import { useState } from 'react';
import { useRouter } from 'expo-router';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Checkbox,
} from 'react-native';
import { colors, spacing, typography, borderRadius } from '../constants/theme';
import { Button } from '../components/Button';
import { Input } from '../components/Input';

export default function LoginPasswordScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const handleLogin = () => {
    // TODO: Implement login logic
    console.log('Login:', { email, password, rememberMe });
    router.replace('/home');
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Back Button */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Text style={styles.backButtonText}>←</Text>
      </TouchableOpacity>

      {/* Logo */}
      <View style={styles.logoContainer}>
        <View style={styles.logo}>
          <Text style={styles.logoText}>d♪</Text>
        </View>
      </View>

      {/* Title */}
      <Text style={styles.title}>Login to your account</Text>

      {/* Input Fields */}
      <View style={styles.inputContainer}>
        <Input
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          icon={<Text style={styles.icon}>✉️</Text>}
        />
        <Input
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          icon={<Text style={styles.icon}>🔒</Text>}
        />
      </View>

      {/* Remember Me */}
      <TouchableOpacity
        style={styles.rememberContainer}
        onPress={() => setRememberMe(!rememberMe)}
        activeOpacity={0.7}
      >
        <View style={[styles.checkbox, rememberMe && styles.checkboxChecked]}>
          {rememberMe && <Text style={styles.checkmark}>✓</Text>}
        </View>
        <Text style={styles.rememberText}>Remember me</Text>
      </TouchableOpacity>

      {/* Login Button */}
      <Button
        title="Log in"
        onPress={handleLogin}
        style={styles.loginButton}
      />

      {/* Forgot Password */}
      <TouchableOpacity
        style={styles.forgotContainer}
        onPress={() => console.log('Forgot password')}
      >
        <Text style={styles.forgotText}>Forgot the password?</Text>
      </TouchableOpacity>

      {/* Divider */}
      <View style={styles.divider}>
        <View style={styles.dividerLine} />
        <Text style={styles.dividerText}>or continue with</Text>
        <View style={styles.dividerLine} />
      </View>

      {/* Social Icons */}
      <View style={styles.socialIcons}>
        <TouchableOpacity
          style={[styles.socialIcon, { backgroundColor: '#FFFFFF' }]}
          onPress={() => router.replace('/home')}
          activeOpacity={0.8}
        >
          <Text style={[styles.socialIconText, { color: '#4285F4' }]}>G</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.socialIcon, { backgroundColor: '#1877F2' }]}
          onPress={() => router.replace('/home')}
          activeOpacity={0.8}
        >
          <Text style={styles.socialIconText}>f</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.socialIcon, { backgroundColor: '#000000' }]}
          onPress={() => router.replace('/home')}
          activeOpacity={0.8}
        >
          <Text style={styles.socialIconText}>🍎</Text>
        </TouchableOpacity>
      </View>

      {/* Sign Up Link */}
      <View style={styles.signUpContainer}>
        <Text style={styles.signUpText}>Don't have an account? </Text>
        <TouchableOpacity onPress={() => console.log('Sign up')}>
          <Text style={styles.signUpLink}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xxl,
    paddingBottom: spacing.xl,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  backButtonText: {
    fontSize: 24,
    color: colors.text,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  logo: {
    width: 100,
    height: 100,
    backgroundColor: colors.backgroundSecondary,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  logoText: {
    fontSize: 60,
    color: colors.primary,
    fontWeight: '700',
  },
  title: {
    ...typography.h1,
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  inputContainer: {
    marginBottom: spacing.md,
  },
  icon: {
    fontSize: 20,
  },
  rememberContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: colors.cardBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  checkboxChecked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  checkmark: {
    color: colors.buttonText,
    fontSize: 12,
    fontWeight: '700',
  },
  rememberText: {
    ...typography.body,
    color: colors.text,
  },
  loginButton: {
    marginBottom: spacing.md,
  },
  forgotContainer: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  forgotText: {
    ...typography.body,
    color: colors.primary,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing.lg,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.cardBorder,
  },
  dividerText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginHorizontal: spacing.md,
  },
  socialIcons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  socialIcon: {
    width: 50,
    height: 50,
    borderRadius: borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialIconText: {
    ...typography.h3,
    color: colors.text,
  },
  signUpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  signUpText: {
    ...typography.body,
    color: colors.text,
  },
  signUpLink: {
    ...typography.body,
    color: colors.primary,
    fontWeight: '600',
  },
});

