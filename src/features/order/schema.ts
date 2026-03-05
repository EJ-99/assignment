import { z } from 'zod';

export const cardFormSchema = z.object({
  cardNumber: z
    .string()
    .regex(/^\d+$/, { message: '숫자만 입력할 수 있습니다.' })
    .length(16, { message: '카드 번호 16자를 입력해주세요.' }),

  expiryMonth: z
    .string()
    .length(2, '월은 2자리로 입력해주세요.')
    .regex(/^(0[1-9]|1[0-2])$/, '01에서 12 사이의 올바른 월을 입력해주세요.'),

  expiryYear: z
    .string()
    .length(2, '연도는 2자리로 입력해주세요.')
    .regex(/^[0-9]{2}$/, '숫자만 입력 가능합니다.'),

  owner: z
    .string()
    .min(1, { message: '소유자 이름을 입력해주세요.' })
    .max(30, { message: '이름은 최대 30자 입력 가능합니다.' }),

  securityCode: z
    .string()
    .regex(/^\d+$/, { message: '숫자만 입력할 수 있습니다.' })
    .length(3, { message: 'CVC 3자리를 입력해주세요.' }),

  password: z
    .string()
    .regex(/^\d+$/, { message: '숫자만 입력할 수 있습니다.' })
    .length(2, { message: '비밀번호 앞 2자리를 입력해주세요.' }),
});

export type CardFormValues = z.infer<typeof cardFormSchema>;
