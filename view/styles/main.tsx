import { Dimensions, StyleSheet } from "react-native";
import { getRelativeCoords } from "react-native-reanimated";

export interface ThemeColors {
  colors: {
    background: string
    textPrimary: string
    primary: string
    card: string
  },
  statusBarStyle: string
  theme: string
}

export const lightTheme: ThemeColors = {
  colors: {
    background: '#FFFFFF',
    textPrimary: '#000000',
    primary: '#007AFF',
    card: '#F2F2F7',
  },
  statusBarStyle: 'dark',
  theme: 'light',
};

export const darkTheme: ThemeColors = {
  colors: {
    background: '#000000',
    textPrimary: '#FFFFFF',
    primary: '#0A84FF',
    card: '#1C1C1E',
  },
  statusBarStyle: 'light',
  theme: 'dark',
};

export const themes = {
  light: lightTheme,
  dark: darkTheme,
};

const GREEN = '#2f8b3a';
const LIGHT_GREEN = 'rgba(255,255,255,0.18)';

const { width, height } = Dimensions.get('window');

const globalStyles = StyleSheet.create({
  greenContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  blackButton: {
    height: 48,
    backgroundColor: '#000000',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
})

const loginStyles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#ffffff' },
  container: { flex: 1, backgroundColor: '#ffffff' },

  logoContainer: {
    alignItems: 'center',
    marginTop: Math.round(height * 0.06),
    marginBottom: 8,
  },
  logo: {
    width: width * 0.6,
    marginHorizontal: "auto",
    paddingTop: 20,
    paddingBottom: 40,
    flexGrow: 1,
    flexShrink: 0,
  },

  card: {
    flexGrow: 1,
    flexShrink: 1,
    backgroundColor: GREEN,
    marginTop: 18,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: 28,
    paddingBottom: 12,
    paddingHorizontal: 24,
    // sombra (iOS)
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    // elevação android
    elevation: 6,
  },

  title: {
    color: '#fff',
    fontSize: 36,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 6,
  },
  subtitle: {
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
    marginBottom: 20,
  },

  form: {
    display: "flex",
    flexDirection: "column"
  },

  label: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 6,
    letterSpacing: 1,
  },

  input: {
    height: 48,
    backgroundColor: LIGHT_GREEN,
    borderRadius: 14,
    paddingHorizontal: 14,
    color: '#fff',
    marginBottom: 12,
    fontSize: 15,
  },

  inputRow: {
    marginBottom: 12,
    position: "relative",
  },

  eyeButton: {
    marginLeft: 8,
    padding: 8,
    justifyContent: 'center',
    alignItems: 'center',
    position: "absolute",
    right: 2,
    zIndex: 10,
    transform: "translateY(-50%)",
    top: "50%",
  },

  loginButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },

  registerRow: {
    marginTop: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  registerText: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 13,
  },
  registerLink: {
    color: 'rgba(255,255,255,0.95)',
    fontSize: 13,
    fontWeight: '700',
  },
});

const homeStyles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    backgroundColor: '#231f20',
    padding: 16,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  welcome: {
    color: '#fff',
    fontSize: 14,
  },
  bold: {
    fontWeight: 'bold',
  },
  bell: {
    fontSize: 22,
    color: '#fff',
  },
  userName: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  content: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 20,
  },
  buttonGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  actionButton: {
    backgroundColor: "#0c8f41",
    width: "48%",
    paddingVertical: 20,
    borderRadius: 12,
    marginBottom: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
  },
});

const appMenuStyle = StyleSheet.create({
  container: {
    display: "flex",
    flex: 1,
    backgroundColor: "#0c8f41"
  },
  buttonGrid: {
    display: "flex",
    marginInline: 10,
  },
  buttonText: {
    color: "#ebebeb",
  }
})

export { globalStyles, loginStyles, homeStyles, appMenuStyle }