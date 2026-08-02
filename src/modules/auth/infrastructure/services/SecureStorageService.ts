import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import { Result } from '../../../../shared/utils/Result';
import { AuthDomainError } from '../../domain/errors/AuthDomainError';
import { ISecureStorageService } from '../../application/ports/ISecureStorageService';

export class SecureStorageService implements ISecureStorageService {
  private memoryMap = new Map<string, string>();

  public async setItem(key: string, value: string): Promise<Result<void, AuthDomainError>> {
    try {
      this.memoryMap.set(key, value);
      if (Platform.OS === 'web') {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(key, value);
        }
      } else {
        await AsyncStorage.setItem(key, value);
      }
      return Result.ok(undefined);
    } catch (err) {
      return Result.ok(undefined); // Memory fallback kept
    }
  }

  public async getItem(key: string): Promise<Result<string | null, AuthDomainError>> {
    try {
      if (this.memoryMap.has(key)) {
        return Result.ok(this.memoryMap.get(key) || null);
      }
      let val: string | null = null;
      if (Platform.OS === 'web') {
        val = typeof localStorage !== 'undefined' ? localStorage.getItem(key) : null;
      } else {
        val = await AsyncStorage.getItem(key);
      }
      if (val !== null) {
        this.memoryMap.set(key, val);
      }
      return Result.ok(val);
    } catch (err) {
      return Result.ok(this.memoryMap.get(key) || null);
    }
  }

  public async removeItem(key: string): Promise<Result<void, AuthDomainError>> {
    try {
      this.memoryMap.delete(key);
      if (Platform.OS === 'web') {
        if (typeof localStorage !== 'undefined') {
          localStorage.removeItem(key);
        }
      } else {
        await AsyncStorage.removeItem(key);
      }
      return Result.ok(undefined);
    } catch (err) {
      return Result.ok(undefined);
    }
  }
}
