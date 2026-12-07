import React, { useState } from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';
import { CameraView, useCameraPermissions, BarcodeScanningResult } from 'expo-camera';

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState<boolean>(false);
  const [barcodeData, setBarcodeData] = useState<string | null>(null);

  // Ladataan kameran käyttöoikeuksien tilaa
  if (!permission) {
    return <View style={styles.container} />;
  }

  // Pyydetään lupa, jos sitä ei ole vielä myönnetty
  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <Text style={styles.permissionText}>
          Sovellus tarvitsee luvan käyttää kameraa viivakoodien lukemiseen.
        </Text>
        <Button onPress={requestPermission} title="Salli kameran käyttö" />
      </View>
    );
  }

  // Käsitellään luettu viivakoodi
  const handleBarcodeScanned = ({ data }: BarcodeScanningResult) => {
    setScanned(true);
    setBarcodeData(data);
  };

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        facing="back"
        barcodeScannerSettings={{
          barcodeTypes: ['ean13', 'ean8'],
        }}
        onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
      />

      {barcodeData && (
        <View style={styles.resultBox}>
          <Text style={styles.barcodeText}>Barcode: {barcodeData}</Text>
          <Button
            title="SCAN AGAIN"
            onPress={() => {
              setScanned(false);
              setBarcodeData(null);
            }}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  permissionText: {
    textAlign: 'center',
    marginBottom: 16,
    fontSize: 16,
  },
  camera: {
    flex: 1,
  },
  resultBox: {
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    padding: 15,
    borderRadius: 6,
    alignItems: 'center',
  },
  barcodeText: {
    color: '#fff',
    fontSize: 18,
    marginBottom: 10,
  },
});