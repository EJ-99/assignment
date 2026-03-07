import { cardFormSchema } from './schema';

describe('cardFormSchema', () => {
  const getValidData = () => ({
    cardNumber: '1234567812345678',
    expiryMonth: '12',
    expiryYear: '25',
    owner: 'GILDONG HONG',
    securityCode: '123',
    password: '12',
  });

  it('모든 값이 올바를 때 유효성 검사를 통과해야 합니다', () => {
    const result = cardFormSchema.safeParse(getValidData());
    expect(result.success).toBe(true);
  });

  describe('카드 번호(cardNumber) 검증', () => {
    it('16자보다 짧으면 실패합니다.', () => {
      const data = { ...getValidData(), cardNumber: '12345678' };
      const result = cardFormSchema.safeParse(data);
      expect(result.success).toBe(false);
      if (!result.success)
        expect(result.error.issues[0].message).toBe(
          '카드 번호 16자를 입력해주세요.',
        );
    });

    it('16자보다 길면 실패합니다.', () => {
      const data = { ...getValidData(), cardNumber: '12345678123456789' };
      const result = cardFormSchema.safeParse(data);
      expect(result.success).toBe(false);
    });

    it('숫자가 아닌 문자를 포함하면 실패합니다.', () => {
      const data = { ...getValidData(), cardNumber: '1234abcd5678efgh' };
      const result = cardFormSchema.safeParse(data);
      expect(result.success).toBe(false);
      if (!result.success)
        expect(result.error.issues[0].message).toBe(
          '숫자만 입력할 수 있습니다.',
        );
    });

    it('특수 기호가 포함되면 실패합니다.', () => {
      const data = { ...getValidData(), cardNumber: '1234-5678-1234-5678' };
      const result = cardFormSchema.safeParse(data);
      expect(result.success).toBe(false);
    });
  });

  describe('만료일(expiryMonth, expiryYear) 검증', () => {
    it('유효하지 않은 달(month)을 입력하면 실패합니다.', () => {
      const data = { ...getValidData(), expiryMonth: '13' };
      const result = cardFormSchema.safeParse(data);
      expect(result.success).toBe(false);
      if (!result.success)
        expect(result.error.issues[0].message).toBe(
          '01에서 12 사이의 올바른 월을 입력해주세요.',
        );
    });

    it('월에 숫자가 아닌 문자를 포함하면 실패합니다.', () => {
      const data = { ...getValidData(), expiryMonth: 'ab' };
      const result = cardFormSchema.safeParse(data);
      expect(result.success).toBe(false);
    });

    it('월이 2자 미만이면 실패합니다.', () => {
      const data = { ...getValidData(), expiryMonth: '1' };
      const result = cardFormSchema.safeParse(data);
      expect(result.success).toBe(false);
    });

    it('월이 2자를 초과하면 실패합니다.', () => {
      const data = { ...getValidData(), expiryMonth: '011' };
      const result = cardFormSchema.safeParse(data);
      expect(result.success).toBe(false);
    });

    it('연도에 숫자가 아닌 문자를 포함하면 실패합니다.', () => {
      const data = { ...getValidData(), expiryYear: 'ab' };
      const result = cardFormSchema.safeParse(data);
      expect(result.success).toBe(false);
    });

    it('연도가 2자 미만이면 실패합니다.', () => {
      const data = { ...getValidData(), expiryYear: '5' };
      const result = cardFormSchema.safeParse(data);
      expect(result.success).toBe(false);
    });

    it('연도가 2자를 초과하면 실패합니다.', () => {
      const data = { ...getValidData(), expiryYear: '2025' };
      const result = cardFormSchema.safeParse(data);
      expect(result.success).toBe(false);
    });
  });

  describe('소유자 이름(owner) 검증', () => {
    it('30자를 초과하면 실패합니다.', () => {
      const data = { ...getValidData(), owner: 'A'.repeat(31) };
      const result = cardFormSchema.safeParse(data);
      expect(result.success).toBe(false);
      if (!result.success)
        expect(result.error.issues[0].message).toBe(
          '이름은 최대 30자 입력 가능합니다.',
        );
    });

    it('1자 미만이면 실패합니다.', () => {
      const data = { ...getValidData(), owner: '' };
      const result = cardFormSchema.safeParse(data);
      expect(result.success).toBe(false);
    });
  });

  describe('보안 코드(securityCode, cvv/cvc) 검증', () => {
    it('숫자가 아닌 문자를 포함하면 실패합니다.', () => {
      const data = { ...getValidData(), securityCode: 'a12' };
      const result = cardFormSchema.safeParse(data);
      expect(result.success).toBe(false);
    });

    it('3자를 초과하면 실패합니다.', () => {
      const data = { ...getValidData(), securityCode: '1234' };
      const result = cardFormSchema.safeParse(data);
      expect(result.success).toBe(false);
    });

    it('3자 미만이면 실패합니다.', () => {
      const data = { ...getValidData(), securityCode: '12' };
      const result = cardFormSchema.safeParse(data);
      expect(result.success).toBe(false);
    });
  });

  describe('비밀번호(password) 검증', () => {
    it('숫자가 아닌 문자를 포함하면 실패합니다.', () => {
      const data = { ...getValidData(), password: 'a2' };
      const result = cardFormSchema.safeParse(data);
      expect(result.success).toBe(false);
    });

    it('2자를 초과하면 실패합니다.', () => {
      const data = { ...getValidData(), password: '123' };
      const result = cardFormSchema.safeParse(data);
      expect(result.success).toBe(false);
    });

    it('2자 미만이면 실패합니다.', () => {
      const data = { ...getValidData(), password: '1' };
      const result = cardFormSchema.safeParse(data);
      expect(result.success).toBe(false);
    });
  });
});
