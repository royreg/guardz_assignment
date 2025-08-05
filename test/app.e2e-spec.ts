import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import { HttpService } from '@nestjs/axios';
import { createInMemoryDataSource } from './utils';
import { getDataSourceToken } from '@nestjs/typeorm';
import { init_app } from '../src/init_app';
import { of } from 'rxjs';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;
  let httpServiceMock: Partial<HttpService>;
  let getMock: jest.Mock;

  beforeAll(async () => {
    const dataSource = await createInMemoryDataSource();

    getMock = jest.fn();
    httpServiceMock = {
      get: getMock,
    };

    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(HttpService)
      .useValue(httpServiceMock)
      .overrideProvider(getDataSourceToken())
      .useValue(dataSource)
      .compile();

    app = moduleFixture.createNestApplication();
    init_app(app);
    await app.init();
  });

  it('should return 400 for payload without urls ', () => {
    return request(app.getHttpServer()).post('/url-group/test').expect(400);
  });

  it('should return 200 for  creating url group,Happy Path ', () => {
    getMock.mockReturnValue(
      of({
        data: 'mock content for testing',
        status: 200,
      }),
    );

    return request(app.getHttpServer())
      .post('/url-group/test')
      .send({ urls: ['http://example.com'] })
      .expect(201)
      .expect((res) => {
        expect(res.body).toHaveProperty('name', 'test');
        expect(res.body).toHaveProperty('urls');
        expect(res.body.urls.length).toBe(1);
        expect(res.body.urls[0]).toHaveProperty(
          'content',
          'mock content for testing',
        );
      });
  });
  it('should return 404 for trying to get urlgroup that doesnt exists ', () => {
    return request(app.getHttpServer())
      .get('/url-group/not_exists')
      .expect(404);
  });
  it('should return 400 for trying to create a group that already exists ', () => {
    // This test relis on sequential execution of tests, as the group 'test' is created in the previous test
    return request(app.getHttpServer())
      .post('/url-group/test')
      .send({ urls: ['http://new.com'] })
      .expect(400);
  });
});
